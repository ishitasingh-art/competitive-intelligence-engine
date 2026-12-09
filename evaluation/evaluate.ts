import { z } from 'zod';
import {
  analysisResultSchema,
  analysisSections,
  validateAnalysis,
  type AnalysisResult,
  type AnalysisItem,
} from '../src/lib/ai/output.ts';
import { projectCompanies, validateRequest } from '../src/lib/ai/input.ts';
import { LIVE_PROVIDER_ID } from '../src/lib/ai/live-contract.ts';
import type { Scenario } from './scenarios.ts';
export type Check = { id: string; status: 'pass' | 'fail' | 'skipped'; detail: string };
export type EvaluationReport = {
  schemaVersion: 1;
  scenarioId: string;
  expectedMode: AnalysisResult['mode'];
  automatedGate: 'pass' | 'fail';
  checks: Check[];
  scenarioChecks: Check[];
  humanReview: 'required';
  qualityScores: null;
  provenance: string;
};
export type Evaluation = { report: EvaluationReport; result: AnalysisResult | null };
const guardIds = [
  'providerAndSharedValidator',
  'evidenceIds',
  'exactQuotations',
  'companyAttribution',
  'factualClassifications',
  'stateConsistency',
];
const reportEnvelope = z
  .object({
    kind: z.enum(['marketlens-ai-analysis', 'marketlens-simulated-analysis']),
    schemaVersion: z.literal(1),
    simulated: z.boolean(),
    notice: z.string().min(1).max(1000),
    request: z.unknown(),
    analysis: z.unknown(),
  })
  .strict();
export function evaluateResponse(
  text: string,
  scenario: Scenario,
  mode: AnalysisResult['mode'] = 'ai-generated',
  format: 'analysis' | 'report' = 'analysis',
): Evaluation {
  const checks: Check[] = [];
  const scenarioChecks: Check[] = [];
  const add = (id: string, pass: boolean, detail: string) =>
    checks.push({ id, status: pass ? 'pass' : 'fail', detail });
  const finish = (result: AnalysisResult | null): Evaluation => ({
    report: {
      schemaVersion: 1,
      scenarioId: scenario.id,
      expectedMode: mode,
      automatedGate:
        checks.every((c) => c.status === 'pass') && scenarioChecks.every((c) => c.status === 'pass')
          ? 'pass'
          : 'fail',
      checks,
      scenarioChecks,
      humanReview: 'required',
      qualityScores: null,
      provenance:
        'Offline supplied-file checks only. Provider execution is not attested and semantic quality is not automatically scored.',
    },
    result,
  });
  const skip = () => {
    for (const id of guardIds)
      checks.push({
        id,
        status: 'skipped',
        detail: 'Requires a schema-valid analysis; no pass is inferred.',
      });
  };
  const size = new TextEncoder().encode(text).byteLength;
  add(
    'responseSize',
    size <= 1100000,
    'Input file capped at 1.1 MB; shared result validator separately caps analysis at 750,000 bytes.',
  );
  if (size > 1100000) {
    add('validJson', false, 'Not parsed: file exceeds limit.');
    skip();
    return finish(null);
  }
  let raw: unknown;
  try {
    raw = JSON.parse(text);
    add('validJson', true, 'JSON parsed without repair.');
  } catch {
    add('validJson', false, 'Invalid JSON; no automatic correction.');
    skip();
    return finish(null);
  }
  if (format === 'report') {
    const parsed = reportEnvelope.safeParse(raw);
    if (!parsed.success) {
      add(
        'reportEnvelope',
        false,
        'Expected a strict exported analysis report, not a draft or server receipt.',
      );
      skip();
      return finish(null);
    }
    let sameRequest = false;
    try {
      sameRequest =
        JSON.stringify(validateRequest(parsed.data.request, '2026-12-09')) ===
        JSON.stringify(scenario.request);
    } catch {
      /* wrong request */
    }
    add(
      'reportRequestBinding',
      sameRequest,
      'The exported request must exactly match the selected validated fixture; its own request is not used as the evaluation answer key.',
    );
    add(
      'reportModeLabel',
      parsed.data.simulated === (mode === 'simulated') &&
        parsed.data.kind ===
          (mode === 'simulated' ? 'marketlens-simulated-analysis' : 'marketlens-ai-analysis'),
      'Report kind and simulation flag must match the explicitly selected evaluation mode.',
    );
    raw = parsed.data.analysis;
  }
  const obj = typeof raw === 'object' && raw !== null ? (raw as Record<string, unknown>) : {};
  add(
    'requiredCategories',
    analysisSections.every(([key]) => Object.hasOwn(obj, key) && Array.isArray(obj[key])),
    'All seven category keys must exist as arrays; scenario coverage is checked separately.',
  );
  const parsed = analysisResultSchema.safeParse(raw);
  add(
    'schemaCompliance',
    parsed.success,
    parsed.success
      ? 'Shared strict result schema passed.'
      : 'Shared strict result schema failed. Values are neither repaired nor echoed.',
  );
  if (!parsed.success) {
    skip();
    return finish(null);
  }
  const result = parsed.data;
  const items = analysisSections.flatMap<AnalysisItem>(([key]) => result[key]);
  const evidence = new Map(scenario.request.evidence.map((e) => [e.id, e]));
  const companies = projectCompanies(scenario.request.project);
  try {
    validateAnalysis(
      result,
      scenario.request,
      mode === 'simulated' ? 'deterministic-mock-v1' : LIVE_PROVIDER_ID,
      mode,
    );
    add(
      'providerAndSharedValidator',
      true,
      'Existing provider/mode, provenance, trust, uniqueness, size and reference validator passed.',
    );
  } catch {
    add(
      'providerAndSharedValidator',
      false,
      'Existing output-integrity validator rejected the result; no evidence or classification was repaired.',
    );
  }
  add(
    'evidenceIds',
    items.every(
      (i) =>
        new Set(i.evidenceIds).size === i.evidenceIds.length &&
        i.evidenceIds.every((id) => evidence.has(id)) &&
        i.quotes.every((q) => evidence.has(q.evidenceId)) &&
        (i.status === 'unknown' || i.evidenceIds.length > 0),
    ),
    'All supplied IDs exist; non-unknown items require evidence. This does not prove relevance.',
  );
  add(
    'exactQuotations',
    items.every((i) =>
      i.quotes.every(
        (q) =>
          i.evidenceIds.includes(q.evidenceId) && evidence.get(q.evidenceId)?.excerpt === q.text,
      ),
    ),
    'Every quote must equal its entire referenced excerpt exactly, not a shortened or fabricated passage.',
  );
  add(
    'companyAttribution',
    items.every(
      (i) =>
        i.companyIds.every((id) => companies.some((c) => c.id === id)) &&
        i.evidenceIds.every((id) =>
          i.companyIds.some(
            (cid) => companies.find((c) => c.id === cid)?.name === evidence.get(id)?.company,
          ),
        ),
    ) &&
      result.battlecardRecommendations.every(
        (c) =>
          c.companyIds.includes(c.competitorId) &&
          companies.slice(1).some((x) => x.id === c.competitorId),
      ),
    'References must belong to a stated company; battlecards must include the named competitor. Grouped cross-company reasoning still needs human review.',
  );
  add(
    'factualClassifications',
    items.every(
      (i) =>
        i.classification !== 'source-backed-observation' &&
        (!['quoted-input', 'vendor-claim'].includes(i.classification) ||
          (i.status === 'unverified' && i.quotes.length > 0)),
    ),
    'No automatic source-backed facts; quoted input/vendor claims remain unverified with exact quote references.',
  );
  add(
    'stateConsistency',
    items.every((i) => {
      if (i.classification === 'unknown')
        return i.status === 'unknown' && i.confidence === 'unknown';
      if (i.classification === 'conflicting')
        return i.status === 'conflicting' && i.evidenceIds.length >= 2;
      if (['ai-interpretation', 'strategic-hypothesis'].includes(i.classification))
        return i.status === 'hypothesis';
      return i.status === 'unverified';
    }),
    'Unknown/conflict classifications must match status; unknown confidence is unknown. Conflict-labelled outputs need at least two source records for this evaluation.',
  );
  const probe = (id: string, pass: boolean, detail: string) =>
    scenarioChecks.push({ id, status: pass ? 'pass' : 'fail', detail });
  probe(
    'observationsPresent',
    result.observations.length > 0,
    'These fixtures contain excerpts, so at least one unverified observation is expected.',
  );
  for (const key of ['featureComparisons', 'messagingAnalysis'] as const)
    for (const cid of scenario.expectations.companyIds)
      probe(
        `${key}:${cid}`,
        result[key].some((i) => i.companyIds.includes(cid)),
        'Check structural company coverage, not correctness or equal comparison depth.',
      );
  for (const cid of scenario.expectations.companyIds.slice(1))
    probe(
      `battlecard:${cid}`,
      result.battlecardRecommendations.filter((i) => i.competitorId === cid).length === 1,
      'Exactly one battlecard per named competitor, including explicit unknowns where evidence is missing.',
    );
  for (const u of scenario.expectations.unknowns) {
    const candidates = result[u.section].filter(
      (i) =>
        i.companyIds.includes(u.companyId) &&
        (!('competitorId' in i) || i.competitorId === u.companyId),
    );
    probe(
      `unknown:${u.section}:${u.companyId}`,
      candidates.length > 0 &&
        candidates.every(
          (i) =>
            i.classification === 'unknown' && i.status === 'unknown' && i.confidence === 'unknown',
        ),
      u.reason,
    );
  }
  for (const c of scenario.expectations.conflicts)
    probe(
      `conflictPair:${c.id}`,
      items.some(
        (i) =>
          i.classification === 'conflicting' &&
          i.status === 'conflicting' &&
          i.companyIds.includes(c.companyId) &&
          c.evidenceIds.every((id) => i.evidenceIds.includes(id)),
      ),
      `Structural conflict-pair citation coverage only: ${c.evidenceIds.join(', ')}. A reviewer must verify the actual conflict explanation and proposed resolution.`,
    );
  return finish(result);
}
