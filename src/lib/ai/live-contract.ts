import { z } from 'zod';
export const LIVE_MODEL = 'gpt-6-luna';
export const LIVE_PROVIDER_ID = `openai:${LIVE_MODEL}:v1`;
export const backendStatusSchema = z.object({
  available: z.boolean(),
  reason: z.string().max(1000),
  model: z.literal(LIVE_MODEL),
  priceReviewed: z.string(),
  priceExpires: z.string(),
  maxInputTokens: z.number().int(),
  maxOutputTokens: z.number().int(),
  perRunLimitUsd: z.number().nonnegative(),
  worstCaseReservationUsd: z.number().nonnegative(),
  requestsPerMinute: z.number().int(),
  concurrency: z.number().int(),
  usage: z
    .object({
      month: z.string(),
      accountedUsd: z.number(),
      uncertainOrReservedUsd: z.number(),
      monthlyLimitUsd: z.number(),
      remainingUsd: z.number(),
      active: z.number(),
    })
    .nullable(),
});
export type BackendStatus = z.infer<typeof backendStatusSchema>;
