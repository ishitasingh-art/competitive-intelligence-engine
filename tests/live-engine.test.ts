import { afterEach, describe, expect, it, vi } from 'vitest';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { once } from 'node:events';
import type { Server } from 'node:http';
import { initializeLedger, UsageLedger } from '../server/ledger';
import { AnalysisService } from '../server/service';
import { createApiServer } from '../server/http';
import {
  loadConfig,
  worstCost,
  MODEL,
  PROVIDER_ID,
  MAX_BODY_BYTES,
  type ServerConfig,
} from '../server/config';
import { buildPayload, OpenAIAdapter, SYSTEM_PROMPT } from '../server/openai';
import { type AnalysisResult, validateAnalysis } from '../src/lib/ai/output';
import { exportAnalysisJson, exportAnalysisMarkdown } from '../src/lib/ai/export';
import { liveRequest, liveResult, responseEnvelope } from './helpers/live-fixture';
const dirs: string[] = [];
const services: AnalysisService[] = [];
const ledgers: UsageLedger[] = [];
const servers: Server[] = [];
function config(patch: Partial<ServerConfig> = {}): ServerConfig {
  const dir = mkdtempSync(join(tmpdir(), 'marketlens-4b-'));
  dirs.push(dir);
  const path = join(dir, 'usage.sqlite');
  const id = initializeLedger(path);
  return {
    ...loadConfig({}),
    enabled: true,
    apiKey: 'test-fixture-not-a-real-key',
    ledgerPath: path,
    ledgerId: id,
    killPath: join(dir, 'KILL'),
    ...patch,
  };
}
function service(c: ServerConfig, transport: typeof fetch) {
  const s = new AnalysisService(c, transport);
  services.push(s);
  return s;
}
async function transport(input?: AnalysisResult) {
  const result = input ?? (await liveResult());
  return vi.fn<typeof fetch>(
    async (url) =>
      new Response(
        JSON.stringify(
          String(url).endsWith('/input_tokens') ? { input_tokens: 100 } : responseEnvelope(result),
        ),
        { headers: { 'Content-Type': 'application/json' } },
      ),
  );
}
afterEach(async () => {
  vi.useRealTimers();
  for (const s of servers.splice(0)) await new Promise<void>((r) => s.close(() => r()));
  for (const s of services.splice(0)) s.ledger?.close();
  for (const l of ledgers.splice(0)) l.close();
  for (const d of dirs.splice(0)) rmSync(d, { recursive: true, force: true });
});
describe('OpenAI contract and prompt', () => {
  it('uses a fixed tool-free structured request, with evidence only in user data', () => {
    const p = buildPayload(liveRequest(), 8000);
    expect(p.model).toBe(MODEL);
    expect(p.store).toBe(false);
    expect(p.tools).toEqual([]);
    expect(p.tool_choice).toBe('none');
    expect(p.text.format.strict).toBe(true);
    expect(p.truncation).toBe('disabled');
    expect(p.input[0].content).toBe(SYSTEM_PROMPT);
    expect(SYSTEM_PROMPT).toContain('UNTRUSTED DATA');
    expect(SYSTEM_PROMPT).not.toContain(liveRequest().evidence[0].excerpt);
    expect(p.input[1].content).toContain(liveRequest().evidence[0].excerpt);
  });
  it('calls the real adapter shape with mocked count and Responses JSON, retaining unverified states', async () => {
    const c = config();
    const t = await transport();
    const s = service(c, t);
    const r = await s.analyze(liveRequest(), new AbortController().signal);
    expect(r.result.mode).toBe('ai-generated');
    expect(r.result.providerId).toBe(PROVIDER_ID);
    expect(r.result.observations[0].status).toBe('unverified');
    expect(r.result.observations[0].quotes[0].text).toBe(liveRequest().evidence[0].excerpt);
    expect(t).toHaveBeenCalledTimes(2);
    expect(t.mock.calls.map(([u]) => u)).toEqual([
      'https://api.openai.com/v1/responses/input_tokens',
      'https://api.openai.com/v1/responses',
    ]);
    expect(JSON.parse(String(t.mock.calls[1][1]?.body)).max_output_tokens).toBe(8000);
    expect(s.status().usage?.accountedUsd).toBeCloseTo(0.00014);
    expect(s.status().usage?.uncertainOrReservedUsd).toBe(0);
  });
  it.each(['reference', 'quote', 'company', 'trust', 'mode', 'conflict', 'identity'])(
    'rejects forged %s without repairing it',
    async (kind) => {
      const r = await liveResult();
      const item = r.observations[0];
      if (kind === 'reference') item.evidenceIds = ['EV-999'];
      if (kind === 'quote') item.quotes[0].text = 'Invented';
      if (kind === 'company') item.companyIds = ['competitor-1'];
      if (kind === 'trust') item.classification = 'source-backed-observation';
      if (kind === 'mode') item.simulated = true;
      if (kind === 'conflict') item.classification = 'conflicting';
      if (kind === 'identity') r.providerId = 'other';
      const s = service(config(), await transport(r));
      await expect(s.analyze(liveRequest(), new AbortController().signal)).rejects.toMatchObject({
        code: 'PROVIDER_OUTPUT',
      });
      expect(s.status().usage?.active).toBe(0);
    },
  );
  it('exports AI output with distinct labels and no false no-model notice', async () => {
    const r = await liveResult();
    const md = exportAnalysisMarkdown(liveRequest(), r);
    expect(md).toContain('AI-GENERATED');
    expect(md).not.toContain('No AI model, API call');
    expect(JSON.parse(exportAnalysisJson(liveRequest(), r)).simulated).toBe(false);
  });
  it('rejects a refused/incomplete response and accounts known usage', async () => {
    const t = vi.fn<typeof fetch>(
      async (u) =>
        new Response(
          JSON.stringify(
            String(u).endsWith('/input_tokens')
              ? { input_tokens: 100 }
              : {
                  model: MODEL,
                  status: 'incomplete',
                  usage: { input_tokens: 100, output_tokens: 8000 },
                  output: [
                    { type: 'message', content: [{ type: 'refusal', refusal: 'not available' }] },
                  ],
                },
          ),
        ),
    );
    const s = service(config(), t);
    await expect(s.analyze(liveRequest(), new AbortController().signal)).rejects.toMatchObject({
      code: 'PROVIDER_OUTPUT',
    });
    expect(t).toHaveBeenCalledTimes(2);
    expect(s.status().usage?.accountedUsd).toBeCloseTo(0.005015);
  });
  it('rejects overlarge provider output and never exposes raw vendor errors', async () => {
    const c = config();
    const t = vi.fn<typeof fetch>(async () => new Response('x'.repeat(1000001)));
    const s = service(c, t);
    await expect(s.analyze(liveRequest(), new AbortController().signal)).rejects.toMatchObject({
      code: 'PROVIDER_OUTPUT',
    });
    const a = new OpenAIAdapter(
      c,
      vi.fn<typeof fetch>(async () => new Response('secret-vendor-error', { status: 401 })),
    );
    await expect(
      a.count(buildPayload(liveRequest(), 8000), new AbortController().signal),
    ).rejects.toMatchObject({ message: expect.not.stringContaining('secret-vendor-error') });
  });
});
describe('server-enforced cost and access controls', () => {
  it('is disabled by default and never touches the provider', async () => {
    const t = vi.fn<typeof fetch>();
    const s = service(loadConfig({}), t);
    expect(s.status().available).toBe(false);
    await expect(s.analyze(liveRequest(), new AbortController().signal)).rejects.toMatchObject({
      code: 'DISABLED',
    });
    expect(t).not.toHaveBeenCalled();
  });
  it('requires both independent activation settings and rejects unsafe limit config', () => {
    expect(loadConfig({ AI_ENABLED: 'true' }).enabled).toBe(false);
    expect(() => loadConfig({ AI_MONTHLY_USD: 'NaN' })).toThrow();
    expect(() => loadConfig({ AI_CONCURRENCY: '0' })).toThrow();
  });
  it('fails closed on missing, mismatched and already initialized ledgers', () => {
    const c = config();
    expect(() => new UsageLedger({ ...c, ledgerId: 'wrong' })).toThrow();
    expect(() => new UsageLedger({ ...c, ledgerPath: c.ledgerPath + 'missing' })).toThrow();
    expect(() => initializeLedger(c.ledgerPath)).toThrow();
  });
  it('rejects missing/invalid evidence before calling a provider', async () => {
    const t = await transport();
    const s = service(config(), t);
    await expect(
      s.analyze({ ...liveRequest(), evidence: [] }, new AbortController().signal),
    ).rejects.toMatchObject({ code: 'NO_EVIDENCE' });
    await expect(
      s.analyze({ ...liveRequest(), extra: 'ignored?' }, new AbortController().signal),
    ).rejects.toThrow();
    expect(t).not.toHaveBeenCalled();
  });
  it('counts the actual structured payload and rejects oversized input before generation', async () => {
    const t = vi.fn<typeof fetch>(
      async () => new Response(JSON.stringify({ input_tokens: 20001 })),
    );
    const s = service(config(), t);
    await expect(s.analyze(liveRequest(), new AbortController().signal)).rejects.toMatchObject({
      code: 'TOKENS',
    });
    expect(t).toHaveBeenCalledTimes(1);
    expect(s.status().usage?.accountedUsd).toBe(0);
  });
  it('checks per-run and monthly ceilings before ANY provider request', async () => {
    for (const patch of [{ perRunNanos: 1 }, { monthlyNanos: 1 }]) {
      const t = await transport();
      const s = service(config(patch), t);
      await expect(s.analyze(liveRequest(), new AbortController().signal)).rejects.toMatchObject({
        code: patch.perRunNanos ? 'RUN_BUDGET' : 'BUDGET',
      });
      expect(t).not.toHaveBeenCalled();
    }
  });
  it('atomically blocks concurrent requests across services sharing one ledger', async () => {
    const c = config();
    const t = vi.fn<typeof fetch>(() => new Promise(() => {}));
    const a = service(c, t),
      b = service(c, t);
    const abort = new AbortController();
    const p = a.analyze(liveRequest(), abort.signal);
    const assertion = expect(p).rejects.toMatchObject({ code: 'CANCELLED' });
    await expect(b.analyze(liveRequest(), new AbortController().signal)).rejects.toMatchObject({
      code: 'BUSY',
    });
    abort.abort();
    await assertion;
    expect(t).toHaveBeenCalledTimes(1);
  });
  it('shares monthly reservations even with spare concurrency capacity', async () => {
    const c = config({ concurrency: 2 });
    c.monthlyNanos = worstCost(c);
    const t = vi.fn<typeof fetch>(() => new Promise(() => {}));
    const s = service(c, t);
    const abort = new AbortController();
    const assertion = expect(s.analyze(liveRequest(), abort.signal)).rejects.toThrow();
    await expect(s.analyze(liveRequest(), new AbortController().signal)).rejects.toMatchObject({
      code: 'BUDGET',
    });
    abort.abort();
    await assertion;
  });
  it('persists rate limits across service instances/restarts', async () => {
    const c = config({ ratePerMinute: 1 });
    const t = await transport();
    const a = service(c, t);
    await a.analyze(liveRequest(), new AbortController().signal);
    const b = service(c, t);
    await expect(b.analyze(liveRequest(), new AbortController().signal)).rejects.toMatchObject({
      code: 'RATE',
    });
    expect(t).toHaveBeenCalledTimes(2);
  });
  it('retains full reservation on provider outage without retrying', async () => {
    const c = config();
    const t = vi.fn<typeof fetch>(async () => {
      throw new Error('vendor secret');
    });
    const s = service(c, t);
    await expect(s.analyze(liveRequest(), new AbortController().signal)).rejects.toMatchObject({
      code: 'PROVIDER_OUTPUT',
    });
    expect(t).toHaveBeenCalledTimes(1);
    expect(s.status().usage?.uncertainOrReservedUsd).toBe(worstCost(c) / 1e9);
  });
  it('enforces a deadline even if transport ignores abort, preserving uncertain billing', async () => {
    vi.useFakeTimers();
    const c = config({ timeoutMs: 1000 });
    const t = vi.fn<typeof fetch>(() => new Promise(() => {}));
    const s = service(c, t);
    const assertion = expect(
      s.analyze(liveRequest(), new AbortController().signal),
    ).rejects.toMatchObject({ code: 'TIMEOUT' });
    await vi.advanceTimersByTimeAsync(1001);
    await assertion;
    expect(s.status().usage?.uncertainOrReservedUsd).toBe(worstCost(c) / 1e9);
  });
  it('blocks a pre-cancelled run without reservation or request', async () => {
    const t = await transport();
    const s = service(config(), t);
    const a = new AbortController();
    a.abort();
    await expect(s.analyze(liveRequest(), a.signal)).rejects.toMatchObject({ code: 'CANCELLED' });
    expect(s.status().usage?.accountedUsd).toBe(0);
    expect(t).not.toHaveBeenCalled();
  });
  it('honors the kill file before execution and during an in-flight call', async () => {
    const c = config();
    const t = vi.fn<typeof fetch>(() => new Promise(() => {}));
    const s = service(c, t);
    writeFileSync(c.killPath, 'disabled');
    await expect(s.analyze(liveRequest(), new AbortController().signal)).rejects.toMatchObject({
      code: 'KILLED',
    });
    expect(t).not.toHaveBeenCalled();
    rmSync(c.killPath);
    vi.useFakeTimers();
    const assertion = expect(
      s.analyze(liveRequest(), new AbortController().signal),
    ).rejects.toMatchObject({ code: 'CANCELLED' });
    writeFileSync(c.killPath, 'disabled');
    await vi.advanceTimersByTimeAsync(251);
    await assertion;
  });
  it('requires re-review after the pricing validity date', () => {
    const s = service(config(), vi.fn<typeof fetch>());
    expect(s.status(Date.parse('2027-01-09T01:00:00Z')).available).toBe(false);
  });
  it('halts durably when provider usage violates enforced limits', async () => {
    const c = config();
    const result = await liveResult();
    const t = vi.fn<typeof fetch>(
      async (u) =>
        new Response(
          JSON.stringify(
            String(u).endsWith('/input_tokens')
              ? { input_tokens: 100 }
              : responseEnvelope(result, 100, 8001),
          ),
        ),
    );
    const s = service(c, t);
    await expect(s.analyze(liveRequest(), new AbortController().signal)).rejects.toMatchObject({
      code: 'USAGE_MISMATCH',
    });
    const other = service(c, t);
    await expect(other.analyze(liveRequest(), new AbortController().signal)).rejects.toMatchObject({
      code: 'HALTED',
    });
  });
  it('does not expire crash reservations or release them on month rollover', () => {
    const c = config();
    const l = new UsageLedger(c);
    ledgers.push(l);
    const start = Date.parse('2026-12-31T23:59:00Z');
    l.reserve('orphan', {}, worstCost(c), start);
    expect(l.snapshot(Date.parse('2027-01-01T01:00:00Z')).uncertainOrReservedUsd).toBe(
      worstCost(c) / 1e9,
    );
    l.settle(
      'orphan',
      { inputTokens: 100, outputTokens: 200, cost: 140000 },
      'complete',
      Date.parse('2027-01-01T01:00:00Z'),
    );
    expect(l.snapshot(Date.parse('2027-02-01')).uncertainOrReservedUsd).toBe(worstCost(c) / 1e9);
  });
});
describe('additional fail-closed recovery cases', () => {
  it('holds the full reservation and durably stops on an unexpected provider model', async () => {
    const c = config();
    const result = await liveResult();
    const t = vi.fn<typeof fetch>(
      async (u) =>
        new Response(
          JSON.stringify(
            String(u).endsWith('/input_tokens')
              ? { input_tokens: 100 }
              : { ...responseEnvelope(result), model: 'unexpected-model' },
          ),
        ),
    );
    const a = service(c, t);
    await expect(a.analyze(liveRequest(), new AbortController().signal)).rejects.toMatchObject({
      code: 'USAGE_MISMATCH',
    });
    expect(a.status().usage?.uncertainOrReservedUsd).toBe(worstCost(c) / 1e9);
    const b = service(c, t);
    expect(b.status().available).toBe(false);
    await expect(b.analyze(liveRequest(), new AbortController().signal)).rejects.toMatchObject({
      code: 'HALTED',
    });
  });
  it('checks usage caps even when the provider returns incomplete output', async () => {
    const c = config();
    const result = await liveResult();
    const t = vi.fn<typeof fetch>(
      async (u) =>
        new Response(
          JSON.stringify(
            String(u).endsWith('/input_tokens')
              ? { input_tokens: 100 }
              : { ...responseEnvelope(result, 100, 8001), status: 'incomplete' },
          ),
        ),
    );
    await expect(
      service(c, t).analyze(liveRequest(), new AbortController().signal),
    ).rejects.toMatchObject({ code: 'USAGE_MISMATCH' });
  });
  it('cannot start generation after a cancelled token-count call returns late', async () => {
    const c = config();
    let release: ((response: Response) => void) | undefined;
    const t = vi.fn<typeof fetch>(
      () =>
        new Promise<Response>((resolve) => {
          release = resolve;
        }),
    );
    const a = service(c, t);
    const abort = new AbortController();
    const assertion = expect(a.analyze(liveRequest(), abort.signal)).rejects.toMatchObject({
      code: 'CANCELLED',
    });
    abort.abort();
    await assertion;
    release?.(new Response(JSON.stringify({ input_tokens: 100 })));
    await new Promise((resolve) => setTimeout(resolve, 20));
    expect(t).toHaveBeenCalledTimes(1);
    expect(a.status().usage?.uncertainOrReservedUsd).toBe(worstCost(c) / 1e9);
  });
});
describe('local HTTP boundary', () => {
  async function api(c: ServerConfig, t: typeof fetch) {
    const s = createApiServer(service(c, t));
    servers.push(s);
    s.listen(0, '127.0.0.1');
    await once(s, 'listening');
    const a = s.address();
    if (!a || typeof a === 'string') throw new Error('address');
    return `http://127.0.0.1:${a.port}`;
  }
  it('exposes safe disabled status, with no credentials or provider calls', async () => {
    const t = vi.fn<typeof fetch>();
    const base = await api(loadConfig({ OPENAI_API_KEY: 'server-test-secret' }), t);
    const r = await fetch(base + '/api/ai/status');
    const text = await r.text();
    expect(text).toContain('"available":false');
    expect(text).not.toContain('server-test-secret');
    expect(r.headers.get('cache-control')).toBe('no-store');
    expect(t).not.toHaveBeenCalled();
  });
  it('rejects remote origins, missing origin, malformed JSON, wrong types and oversize requests', async () => {
    const t = await transport();
    const base = await api(config(), t);
    for (const [headers, body, status] of [
      [{ Origin: 'https://untrusted.invalid', 'Content-Type': 'application/json' }, '{}', 403],
      [{ 'Content-Type': 'application/json' }, '{}', 403],
      [{ Origin: 'http://localhost:3000', 'Content-Type': 'text/plain' }, '{}', 415],
      [{ Origin: 'http://localhost:3000', 'Content-Type': 'application/json' }, '{', 400],
      [
        { Origin: 'http://localhost:3000', 'Content-Type': 'application/json' },
        'x'.repeat(MAX_BODY_BYTES + 1),
        413,
      ],
    ] as const) {
      const r = await fetch(base + '/api/ai/analyze', { method: 'POST', headers, body });
      expect(r.status).toBe(status);
    }
    expect(t).not.toHaveBeenCalled();
  });
  it('processes validated local requests using ONLY mocked provider responses', async () => {
    const t = await transport();
    const base = await api(config(), t);
    const r = await fetch(base + '/api/ai/analyze', {
      method: 'POST',
      headers: { Origin: 'http://localhost:3000', 'Content-Type': 'application/json' },
      body: JSON.stringify(liveRequest()),
    });
    expect(r.status).toBe(200);
    const payload = await r.json();
    expect(validateAnalysis(payload.result, liveRequest(), PROVIDER_ID, 'ai-generated').mode).toBe(
      'ai-generated',
    );
    expect(t).toHaveBeenCalledTimes(2);
  });
});
