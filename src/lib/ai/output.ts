import { z } from 'zod';
import { projectCompanies, type AnalysisRequest, InputError } from './input.ts';
const id = z.string().min(1).max(80);
const text = z.string().min(1).max(2500);
const notes = z.array(z.string().min(1).max(600)).min(1).max(8);
export const analysisItemSchema = z
  .object({
    id,
    title: z.string().min(1).max(160),
    statement: text,
    companyIds: z.array(id).min(1).max(4),
    evidenceIds: z.array(id).max(40),
    classification: z.enum([
      'quoted-input',
      'vendor-claim',
      'ai-interpretation',
      'strategic-hypothesis',
      'unknown',
      'conflicting',
      'source-backed-observation',
    ]),
    status: z.enum(['unverified', 'hypothesis', 'unknown', 'conflicting']),
    confidence: z.enum(['unknown', 'low']),
    confidenceRationale: z.string().min(1).max(600),
    limitations: notes,
    assumptions: notes,
    quotes: z
      .array(z.object({ evidenceId: id, text: z.string().min(1).max(4000) }).strict())
      .max(40),
    simulated: z.boolean(),
  })
  .strict();
export const competitiveObservationSchema = analysisItemSchema
  .extend({ category: z.literal('observation') })
  .strict();
export const featureComparisonSchema = analysisItemSchema
  .extend({ dimension: z.literal('Feature availability') })
  .strict();
export const messagingAnalysisSchema = analysisItemSchema
  .extend({ dimension: z.literal('Messaging evidence') })
  .strict();
export const positioningHypothesisSchema = analysisItemSchema
  .extend({ validationStep: text })
  .strict();
export const opportunityHypothesisSchema = analysisItemSchema
  .extend({ validationStep: text })
  .strict();
export const battlecardRecommendationSchema = analysisItemSchema
  .extend({
    competitorId: id,
    whereWeWin: text,
    whereWeMayLose: text,
    discoveryQuestions: z.array(text).min(1).max(5),
  })
  .strict();
export const gtmRecommendationSchema = analysisItemSchema
  .extend({ targetAudience: text, action: text, experiment: text, successMetric: text })
  .strict();
export const analysisResultSchema = z
  .object({
    schemaVersion: z.literal(1),
    providerId: id,
    mode: z.enum(['simulated', 'ai-generated']),
    observations: z.array(competitiveObservationSchema).max(40),
    featureComparisons: z.array(featureComparisonSchema).min(1).max(4),
    messagingAnalysis: z.array(messagingAnalysisSchema).min(1).max(4),
    positioningHypotheses: z.array(positioningHypothesisSchema).min(1).max(4),
    opportunityHypotheses: z.array(opportunityHypothesisSchema).min(1).max(4),
    battlecardRecommendations: z.array(battlecardRecommendationSchema).max(3),
    gtmRecommendations: z.array(gtmRecommendationSchema).min(1).max(5),
  })
  .strict();
export type AnalysisItem = z.infer<typeof analysisItemSchema>;
export type AnalysisResult = z.infer<typeof analysisResultSchema>;
export const analysisSections = [
  ['observations', 'Competitive observations'],
  ['featureComparisons', 'Feature comparisons'],
  ['messagingAnalysis', 'Messaging analysis'],
  ['positioningHypotheses', 'Positioning hypotheses'],
  ['opportunityHypotheses', 'Opportunity hypotheses'],
  ['battlecardRecommendations', 'Battlecard recommendations'],
  ['gtmRecommendations', 'GTM recommendations'],
] as const;
export function validateAnalysis(
  input: unknown,
  request: AnalysisRequest,
  providerId: string,
  mode: AnalysisResult['mode'],
): AnalysisResult {
  let size: number;
  try {
    size = new TextEncoder().encode(JSON.stringify(input)).byteLength;
  } catch {
    throw new InputError('Provider returned an invalid response.');
  }
  if (size > 750000) throw new InputError('Provider response exceeds the permitted size.');
  const result = analysisResultSchema.parse(input);
  if (result.providerId !== providerId || result.mode !== mode)
    throw new InputError('Provider identity or simulation mode does not match.');
  const companyIds = new Set(projectCompanies(request.project).map((c) => c.id));
  const evidence = new Map(request.evidence.map((e) => [e.id, e]));
  const itemIds = new Set<string>();
  for (const [key] of analysisSections)
    for (const item of result[key]) {
      if (itemIds.has(item.id)) throw new InputError('Duplicate analysis item ID.');
      itemIds.add(item.id);
      if (
        new Set(item.companyIds).size !== item.companyIds.length ||
        item.companyIds.some((id) => !companyIds.has(id))
      )
        throw new InputError('Analysis refers to an unknown company.');
      if (item.simulated !== (mode === 'simulated'))
        throw new InputError('Every output must retain its simulation label.');
      if (item.classification === 'source-backed-observation')
        throw new InputError(
          'Untrusted input cannot be automatically promoted to a source-backed fact. Independent evidence review is required.',
        );
      if (item.status !== 'unknown' && !item.evidenceIds.length)
        throw new InputError('Non-unknown outputs require evidence references.');
      if (
        new Set(item.evidenceIds).size !== item.evidenceIds.length ||
        item.evidenceIds.some((id) => !evidence.has(id))
      )
        throw new InputError('Analysis contains an invalid evidence reference.');
      if (
        item.evidenceIds.some(
          (id) =>
            !item.companyIds.some(
              (companyId) =>
                projectCompanies(request.project).find((c) => c.id === companyId)?.name ===
                evidence.get(id)?.company,
            ),
        )
      )
        throw new InputError('Evidence does not belong to the stated companies.');
      if (
        (item.classification === 'quoted-input' || item.classification === 'vendor-claim') &&
        (item.status !== 'unverified' || !item.quotes.length)
      )
        throw new InputError(
          'Supplied statements must remain unverified and retain their exact quotes.',
        );
      if (
        (item.classification === 'unknown' || item.classification === 'conflicting') &&
        item.status !== item.classification
      )
        throw new InputError('Unknown or conflicting output states must be preserved.');
      if (
        (item.classification === 'ai-interpretation' ||
          item.classification === 'strategic-hypothesis') &&
        item.status !== 'hypothesis'
      )
        throw new InputError('Interpretations must remain hypotheses.');
      for (const quote of item.quotes)
        if (
          !item.evidenceIds.includes(quote.evidenceId) ||
          evidence.get(quote.evidenceId)?.excerpt !== quote.text
        )
          throw new InputError('Quoted evidence must exactly match a referenced input excerpt.');
    }
  for (const card of result.battlecardRecommendations)
    if (!card.competitorId.startsWith('competitor-') || !companyIds.has(card.competitorId))
      throw new InputError('Battlecard must refer to a project competitor.');
  return result;
}
