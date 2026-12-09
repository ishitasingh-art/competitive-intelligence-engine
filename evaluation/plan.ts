import { createHash } from 'node:crypto';
import { buildPayload } from '../server/openai.ts';
import {
  loadConfig,
  MODEL,
  PRICE_REVIEWED,
  PRICE_EXPIRES,
  dollars,
  worstCost,
} from '../server/config.ts';
import { loadScenario, scenarioIds } from './scenarios.ts';
export function offlinePlan() {
  const config = loadConfig({});
  const cases = scenarioIds.map((id) => {
    const s = loadScenario(id);
    const payload = buildPayload(s.request, config.maxOutputTokens);
    const text = JSON.stringify(payload);
    const bytes = new TextEncoder().encode(text).byteLength;
    return {
      scenarioId: id,
      records: s.request.evidence.length,
      payloadUtf8Bytes: bytes,
      payloadSha256: createHash('sha256').update(text).digest('hex'),
      approximateInputTokenRange: [Math.ceil(bytes / 5), Math.ceil(bytes / 2.5)],
      plannedOutputTokenRange: [2000, 6000],
      configuredMaxInputTokens: config.maxInputTokens,
      configuredMaxOutputTokens: config.maxOutputTokens,
      worstCaseReservationUsd: dollars(worstCost(config)),
    };
  });
  return {
    schemaVersion: 1,
    model: MODEL,
    priceReviewed: PRICE_REVIEWED,
    priceExpires: PRICE_EXPIRES,
    minimumGenerationRequests: 3,
    minimumTokenCountRequests: 3,
    minimumTotalProviderHttpRequests: 6,
    cases,
    totalWorstCaseReservationUsd: dollars(worstCost(config) * 3),
    perRunLimitUsd: dollars(config.perRunNanos),
    monthlyLimitUsd: dollars(config.monthlyNanos),
    notice:
      'Offline preparation only; no network request or key access. Token ranges are rough byte-based planning estimates, NOT exact token counts or authoritative billing limits. The approved server count endpoint must enforce the actual count including formatting/schema. No paid request is approved by this plan.',
  };
}
