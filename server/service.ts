import { randomUUID } from 'node:crypto';
import { existsSync } from 'node:fs';
import type { AnalysisResult } from '../src/lib/ai/output.ts';
import { validateRequest } from '../src/lib/ai/input.ts';
import {
  ServiceError,
  MODEL,
  PRICE_EXPIRES,
  PRICE_REVIEWED,
  dollars,
  worstCost,
  type ServerConfig,
} from './config.ts';
import { UsageLedger } from './ledger.ts';
import { OpenAIAdapter, buildPayload, type ProviderUsage } from './openai.ts';
export class AnalysisService {
  config: ServerConfig;
  ledger: UsageLedger | null;
  adapter: OpenAIAdapter;
  stopped = false;
  constructor(config: ServerConfig, transport: typeof fetch = fetch) {
    this.config = config;
    this.adapter = new OpenAIAdapter(config, transport);
    // No ledger creation, repair or network calls at startup.
    this.ledger = config.enabled ? new UsageLedger(config) : null;
  }
  assertReady(now = Date.now()) {
    if (!this.config.enabled || !this.config.apiKey)
      throw new ServiceError(
        'DISABLED',
        'Live AI is disabled. Use the free simulator. Billing activation requires explicit owner approval.',
        503,
      );
    if (this.stopped || existsSync(this.config.killPath))
      throw new ServiceError('KILLED', 'Live AI is stopped by the server kill switch.', 503);
    if (new Date(now).toISOString().slice(0, 10) > PRICE_EXPIRES)
      throw new ServiceError(
        'PRICE_REVIEW',
        'Model pricing must be reviewed before further live requests.',
        503,
      );
    if (!this.ledger) throw new ServiceError('LEDGER', 'A durable usage ledger is required.', 503);
    if (this.ledger.isHalted())
      throw new ServiceError(
        'HALTED',
        'Usage accounting requires operator review. Live AI is blocked.',
        503,
      );
  }
  status(now = Date.now()) {
    let available = true;
    let reason = 'Configured backend; each analysis sends supplied evidence to OpenAI.';
    try {
      this.assertReady(now);
    } catch (e) {
      available = false;
      reason = e instanceof ServiceError ? e.message : 'Backend unavailable.';
    }
    return {
      available,
      reason,
      model: MODEL,
      priceReviewed: PRICE_REVIEWED,
      priceExpires: PRICE_EXPIRES,
      maxInputTokens: this.config.maxInputTokens,
      maxOutputTokens: this.config.maxOutputTokens,
      perRunLimitUsd: dollars(this.config.perRunNanos),
      worstCaseReservationUsd: dollars(worstCost(this.config)),
      requestsPerMinute: this.config.ratePerMinute,
      concurrency: this.config.concurrency,
      usage: this.ledger?.snapshot(now) ?? null,
    };
  }
  async analyze(input: unknown, signal: AbortSignal) {
    this.assertReady();
    const request = validateRequest(input);
    if (!request.evidence.length)
      throw new ServiceError(
        'NO_EVIDENCE',
        'Add evidence before using paid analysis. The simulator can demonstrate unknown states for free.',
      );
    if (signal.aborted)
      throw new ServiceError('CANCELLED', 'Analysis cancelled before execution.', 499);
    const ledger = this.ledger!;
    const id = randomUUID();
    ledger.reserve(id, request, worstCost(this.config));
    const controller = new AbortController();
    let timedOut = false;
    const billing: { value: ProviderUsage | null } = { value: null };
    const abort = () => controller.abort();
    signal.addEventListener('abort', abort, { once: true });
    const timer = setTimeout(() => {
      timedOut = true;
      controller.abort();
    }, this.config.timeoutMs);
    const killWatcher = setInterval(() => {
      if (this.stopped || existsSync(this.config.killPath)) controller.abort();
    }, 250);
    const cancelled = new Promise<never>((_, reject) => {
      controller.signal.addEventListener(
        'abort',
        () =>
          reject(
            new ServiceError(
              timedOut ? 'TIMEOUT' : 'CANCELLED',
              timedOut
                ? 'Provider deadline exceeded. No automatic retry was made; the full reservation remains held.'
                : 'Analysis stopped. Provider cancellation is best effort; charges may still apply.',
              timedOut ? 504 : 499,
            ),
          ),
        { once: true },
      );
    });
    let state = 'failed';
    let result: AnalysisResult | undefined;
    let failure: unknown;
    try {
      const work = async () => {
        const payload = buildPayload(structuredClone(request), this.config.maxOutputTokens);
        const count = await this.adapter.count(payload, controller.signal);
        if (count > this.config.maxInputTokens) {
          billing.value = { inputTokens: 0, outputTokens: 0, cost: 0 };
          throw new ServiceError(
            'TOKENS',
            'Input exceeds the server token limit, including instructions and schema. No analysis was generated.',
            413,
          );
        }
        this.assertReady();
        if (controller.signal.aborted)
          throw new ServiceError('CANCELLED', 'Analysis stopped before generation.', 499);
        const result = await this.adapter.generate(
          payload,
          request,
          count,
          controller.signal,
          (u) => {
            if (!controller.signal.aborted) billing.value = u;
          },
        );
        if (controller.signal.aborted)
          throw new ServiceError('CANCELLED', 'Analysis stopped.', 499);
        return result;
      };
      result = await Promise.race([work(), cancelled]);
      state = 'complete';
    } catch (error) {
      failure =
        error instanceof ServiceError
          ? error
          : new ServiceError(
              'PROVIDER_OUTPUT',
              'The provider failed or returned an invalid result. No automatic retry was made. Review evidence or use simulation.',
              502,
            );
      if (error instanceof ServiceError && error.code === 'USAGE_MISMATCH') {
        this.stopped = true;
        try {
          ledger.halt();
        } catch {
          failure = new ServiceError(
            'ACCOUNTING',
            'Usage accounting requires operator review.',
            503,
          );
        }
      }
    } finally {
      clearTimeout(timer);
      clearInterval(killWatcher);
      signal.removeEventListener('abort', abort);
      controller.abort();
    }
    try {
      ledger.settle(id, billing.value, state);
    } catch {
      this.stopped = true;
      throw new ServiceError(
        'ACCOUNTING',
        'Accounting could not be finalized. Live analysis is stopped for operator review.',
        503,
      );
    }
    if (failure) throw failure;
    if (!result) throw new ServiceError('PROVIDER_OUTPUT', 'No valid analysis was returned.', 502);
    return {
      result,
      model: MODEL,
      runId: id,
      usage: billing.value
        ? {
            inputTokens: billing.value.inputTokens,
            outputTokens: billing.value.outputTokens,
            accountedUsd: dollars(billing.value.cost),
          }
        : null,
    };
  }
}
