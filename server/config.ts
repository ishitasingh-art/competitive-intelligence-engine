import { resolve } from 'node:path';
export const MODEL = 'gpt-6-luna';
export const PROVIDER_ID = `openai:${MODEL}:v1`;
export const PRICE_REVIEWED = '2026-12-09';
export const PRICE_EXPIRES = '2027-01-08';
// Integer nanodollars. Conservative accounting rates: cover cache writes/regional premium with headroom; no discounts assumed.
export const INPUT_NANOS = 150;
export const OUTPUT_NANOS = 625;
export const MAX_BODY_BYTES = 300000;
export class ServiceError extends Error {
  code: string;
  status: number;
  constructor(code: string, message: string, status = 400) {
    super(message);
    this.code = code;
    this.status = status;
  }
}
export type ServerConfig = {
  enabled: boolean;
  apiKey: string;
  ledgerPath: string;
  ledgerId: string;
  killPath: string;
  maxInputTokens: number;
  maxOutputTokens: number;
  perRunNanos: number;
  monthlyNanos: number;
  ratePerMinute: number;
  concurrency: number;
  timeoutMs: number;
};
function integer(value: string | undefined, fallback: number, min: number, max: number) {
  const n = value === undefined ? fallback : Number(value);
  if (!Number.isSafeInteger(n) || n < min || n > max)
    throw new ServiceError('CONFIG', 'Server limits are invalid.', 503);
  return n;
}
function money(value: string | undefined, fallback: string) {
  const raw = value ?? fallback;
  if (!/^\d+(?:\.\d{1,6})?$/.test(raw))
    throw new ServiceError('CONFIG', 'Server budgets are invalid.', 503);
  return integer(String(Math.round(Number(raw) * 1e9)), 0, 1, 100 * 1e9);
}
export function loadConfig(env: NodeJS.ProcessEnv = process.env): ServerConfig {
  return {
    enabled: env.AI_ENABLED === 'true' && env.AI_BILLING_APPROVAL === 'explicitly-approved',
    apiKey: env.OPENAI_API_KEY ?? '',
    ledgerPath: resolve(env.AI_LEDGER_PATH ?? 'var/usage.sqlite'),
    ledgerId: env.AI_LEDGER_ID ?? '',
    killPath: resolve(env.AI_KILL_FILE ?? 'var/AI_DISABLED'),
    maxInputTokens: integer(env.AI_MAX_INPUT_TOKENS, 20000, 1000, 32000),
    maxOutputTokens: integer(env.AI_MAX_OUTPUT_TOKENS, 8000, 1000, 12000),
    perRunNanos: money(env.AI_PER_RUN_USD, '0.01'),
    monthlyNanos: money(env.AI_MONTHLY_USD, '1.00'),
    ratePerMinute: integer(env.AI_REQUESTS_PER_MINUTE, 3, 1, 10),
    concurrency: integer(env.AI_CONCURRENCY, 1, 1, 2),
    timeoutMs: integer(env.AI_TIMEOUT_MS, 60000, 1000, 120000),
  };
}
export const dollars = (nanos: number) => nanos / 1e9;
export const worstCost = (config: ServerConfig) =>
  config.maxInputTokens * INPUT_NANOS + config.maxOutputTokens * OUTPUT_NANOS;
