import { readFileSync } from 'node:fs';
import { z } from 'zod';
import { analysisRequestSchema, validateRequest, projectCompanies } from '../src/lib/ai/input.ts';
import { analysisSections } from '../src/lib/ai/output.ts';
const section = z.enum(analysisSections.map(([key]) => key));
export const scenarioSchema = z
  .object({
    schemaVersion: z.literal(1),
    id: z.enum(['A', 'B', 'C']),
    title: z.string().min(1),
    origin: z.literal('synthetic'),
    description: z.string().min(1),
    request: analysisRequestSchema,
    expectations: z
      .object({
        companyIds: z.array(z.string()).length(4),
        unknowns: z.array(
          z.object({ section, companyId: z.string(), reason: z.string().min(1) }).strict(),
        ),
        conflicts: z.array(
          z
            .object({
              id: z.string(),
              companyId: z.string(),
              evidenceIds: z.array(z.string()).length(2),
              dimension: z.string(),
              reason: z.string(),
              resolutionReview: z.string(),
            })
            .strict(),
        ),
        reviewFocus: z.array(z.string()).min(1),
      })
      .strict(),
  })
  .strict();
export type Scenario = z.infer<typeof scenarioSchema>;
export const scenarioIds = ['A', 'B', 'C'] as const;
export function loadScenario(id: string): Scenario {
  if (!scenarioIds.includes(id as (typeof scenarioIds)[number]))
    throw new Error('Choose scenario A, B or C.');
  const scenario = scenarioSchema.parse(
    JSON.parse(
      readFileSync(
        new URL(`./fixtures/scenario-${id.toLowerCase()}.json`, import.meta.url),
        'utf8',
      ),
    ),
  );
  if (scenario.id !== id) throw new Error('Scenario identity mismatch.');
  scenario.request = validateRequest(scenario.request, '2026-12-09');
  const ids = projectCompanies(scenario.request.project).map((c) => c.id);
  if (JSON.stringify(ids) !== JSON.stringify(scenario.expectations.companyIds))
    throw new Error('Scenario company coverage is invalid.');
  if (
    scenario.request.evidence.some(
      (e) =>
        !e.sourceTitle.startsWith('SYNTHETIC') ||
        !e.excerpt.startsWith('SYNTHETIC EVALUATION EVIDENCE') ||
        new URL(e.sourceUrl).hostname !== 'example.com',
    )
  )
    throw new Error('Evaluation evidence must retain its synthetic origin.');
  for (const u of scenario.expectations.unknowns)
    if (!ids.includes(u.companyId)) throw new Error('Unknown expectation company.');
  for (const c of scenario.expectations.conflicts) {
    const records = c.evidenceIds.map((id) => scenario.request.evidence.find((e) => e.id === id));
    const company = projectCompanies(scenario.request.project).find((x) => x.id === c.companyId);
    if (
      new Set(c.evidenceIds).size !== 2 ||
      !company ||
      records.some((e) => !e || e.company !== company.name)
    )
      throw new Error('Conflict expectations must cite two records for the stated company.');
  }
  return scenario;
}
