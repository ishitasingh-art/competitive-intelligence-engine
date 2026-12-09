import { z } from 'zod';
import { InputError, validateRequest } from './input.ts';
import { validateAnalysis } from './output.ts';
import { LIVE_MODEL, LIVE_PROVIDER_ID, backendStatusSchema } from './live-contract.ts';
export async function fetchBackendStatus(signal?: AbortSignal) {
  const r = await fetch('/api/ai/status', { signal, cache: 'no-store' });
  if (!r.ok)
    throw new InputError(
      'The local AI backend is unavailable. Start it locally or use simulation.',
    );
  return backendStatusSchema.parse(await r.json());
}
const receiptSchema = z
  .object({
    result: z.unknown(),
    model: z.literal(LIVE_MODEL),
    runId: z.string().uuid(),
    usage: z
      .object({
        inputTokens: z.number().int().nonnegative(),
        outputTokens: z.number().int().nonnegative(),
        accountedUsd: z.number().nonnegative(),
      })
      .nullable(),
  })
  .strict();
export async function runRemoteAnalysis(input: unknown, signal: AbortSignal) {
  const request = validateRequest(input);
  const r = await fetch('/api/ai/analyze', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(request),
    signal,
  });
  if (!r.ok) {
    const error = z
      .object({ error: z.object({ code: z.string().max(80), message: z.string().max(1000) }) })
      .safeParse(await r.json().catch(() => null));
    throw new InputError(
      error.success
        ? error.data.error.message
        : 'AI analysis failed. No automatic retry was made. Use simulation or check the local backend.',
    );
  }
  const text = await r.text();
  if (new TextEncoder().encode(text).byteLength > 1100000)
    throw new InputError('Backend response was too large.');
  const receipt = receiptSchema.parse(JSON.parse(text));
  return {
    ...receipt,
    result: validateAnalysis(receipt.result, request, LIVE_PROVIDER_ID, 'ai-generated'),
  };
}
