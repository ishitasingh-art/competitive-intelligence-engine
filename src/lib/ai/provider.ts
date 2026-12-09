import {
  validateRequest,
  projectCompanies,
  InputError,
  type AnalysisRequest,
  type UserEvidence,
} from './input.ts';
import { validateAnalysis, type AnalysisItem, type AnalysisResult } from './output.ts';

export interface AnalysisProvider {
  readonly id: string;
  readonly mode: 'simulated' | 'ai-generated';
  analyze(request: AnalysisRequest, options?: { signal?: AbortSignal }): Promise<unknown>;
}
export const providerPolicy = Object.freeze({
  allowLiveProviders: false,
  maxResponseBytes: 750000,
});
function item(
  id: string,
  title: string,
  companyIds: string[],
  records: UserEvidence[],
  statement: string,
  hypothesis = false,
): AnalysisItem {
  const known = records.length > 0;
  return {
    id,
    title,
    companyIds,
    statement: known
      ? statement
      : 'Unknown: no relevant evidence was supplied. Website addresses and project descriptions are not collected evidence.',
    evidenceIds: records.map((e) => e.id),
    classification: !known ? 'unknown' : hypothesis ? 'strategic-hypothesis' : 'quoted-input',
    status: !known ? 'unknown' : hypothesis ? 'hypothesis' : 'unverified',
    confidence: known ? 'low' : 'unknown',
    confidenceRationale: known
      ? `${records.length} user-supplied excerpt(s); source authenticity, completeness and context have not been independently checked.`
      : 'No relevant excerpt is available; no capability or advantage can be inferred.',
    limitations: [
      'Simulated output from fixed rules, not a language model.',
      'No websites were fetched. Supplied statements are untrusted; no human verification or measured competitive advantage is established.',
    ],
    assumptions: known
      ? [
          'The submitter attributed the excerpts to the correct companies; that attribution still requires review.',
        ]
      : ['No product or market facts are assumed from missing evidence.'],
    quotes: records.slice(0, 1).map((e) => ({ evidenceId: e.id, text: e.excerpt })),
    simulated: true,
  };
}
// Pure templates and verbatim quotes. No fetch, tools, prompt execution, clock or randomness.
export class DeterministicMockProvider implements AnalysisProvider {
  readonly id = 'deterministic-mock-v1';
  readonly mode = 'simulated' as const;
  async analyze(request: AnalysisRequest, options?: { signal?: AbortSignal }): Promise<unknown> {
    if (options?.signal?.aborted) throw new InputError('Analysis cancelled.');
    const companies = projectCompanies(request.project);
    const all = request.evidence;
    const recordsFor = (name: string) => all.filter((e) => e.company === name);
    const scopeIds = companies.map((c) => c.id);
    const primary = companies[0];
    return {
      schemaVersion: 1,
      providerId: this.id,
      mode: this.mode,
      observations: all.map((e) => {
        const company = companies.find((c) => c.name === e.company)!;
        const value = item(
          `observation-${e.id}`,
          `${company.name} · Supplied statement`,
          [company.id],
          [e],
          'The quoted text below is user-provided input. Its presence does not establish that the page says it or that the statement is true.',
        );
        if (e.verificationStatus === 'vendor-claim') value.classification = 'vendor-claim';
        return { ...value, category: 'observation' };
      }),
      featureComparisons: companies.map((c) => ({
        ...item(
          `features-${c.id}`,
          `${c.name} · Feature review`,
          [c.id],
          recordsFor(c.name).filter((e) =>
            ['product-page', 'documentation', 'user-notes'].includes(e.sourceType),
          ),
          'Review these supplied excerpts for feature availability. No feature presence, parity, absence or superiority has been inferred.',
        ),
        dimension: 'Feature availability',
      })),
      messagingAnalysis: companies.map((c) => ({
        ...item(
          `messaging-${c.id}`,
          `${c.name} · Messaging review`,
          [c.id],
          recordsFor(c.name).filter((e) => ['product-page', 'messaging'].includes(e.sourceType)),
          `Compare the supplied language with the user-defined audience: ${request.project.targetCustomer}. No value proposition or persona has been inferred as fact.`,
        ),
        dimension: 'Messaging evidence',
      })),
      positioningHypotheses: [
        {
          ...item(
            'positioning-1',
            'Test a positioning hypothesis',
            scopeIds,
            new Set(all.map((e) => e.company)).size >= 2 ? all : [],
            `Compare ${primary.name} with the named alternatives using the quoted passages. Proposed research question: does the supplied narrative fit ${request.project.targetCustomer}? Differentiation and relative position remain unknown.`,
            true,
          ),
          validationStep:
            'Review source authenticity, then interview representative buyers and test one common workflow before asserting differentiation.',
        },
      ],
      opportunityHypotheses: [
        {
          ...item(
            'opportunity-1',
            'Turn the objective into a validation question',
            scopeIds,
            all,
            `Use the user-defined objective to plan research: ${request.project.researchObjective}. No unmet demand, segment gap or willingness to pay is established.`,
            true,
          ),
          validationStep:
            'Ask target buyers whether the objective reflects a real problem; check every cited statement against its source before treating it as a research finding.',
        },
      ],
      battlecardRecommendations: companies.slice(1).map((c) => {
        const relevant = [...recordsFor(primary.name), ...recordsFor(c.name)];
        const enough = recordsFor(primary.name).length && recordsFor(c.name).length;
        return {
          ...item(
            `battlecard-${c.id}`,
            `${c.name} · Battlecard preparation`,
            [primary.id, c.id],
            enough ? relevant : [],
            'Prepare discovery from the quoted evidence. No win/loss advantage is established by this simulation.',
            true,
          ),
          competitorId: c.id,
          whereWeWin:
            'Unknown. Validate required workflows and source claims before making a win statement.',
          whereWeMayLose: 'Unknown. Missing evidence is not evidence of a competitor weakness.',
          discoveryQuestions: [
            `Which statements about ${c.name} need a source check or demonstration?`,
            `Which workflow matters most to ${request.project.targetCustomer}?`,
          ],
        };
      }),
      gtmRecommendations: [
        {
          ...item(
            'gtm-1',
            all.length
              ? 'Run an evidence-review sprint before message testing'
              : 'Add evidence before planning GTM activity',
            scopeIds,
            all,
            `Proposed next step for ${request.project.product.name}: verify the supplied excerpts before developing messaging or campaign claims.`,
            true,
          ),
          targetAudience: request.project.targetCustomer,
          action:
            'Check source attribution, dates, context and permissions. Record unknowns rather than filling them with guesses.',
          experiment: `After evidence review, conduct buyer interviews around the supplied objective: ${request.project.researchObjective}`,
          successMetric:
            'Proposed learning target: every externally used statement has reviewed evidence and all unresolved claims remain labelled. No campaign result or conversion improvement is claimed.',
        },
      ],
    };
  }
}
export async function runAnalysis(
  provider: AnalysisProvider,
  input: unknown,
  options?: { signal?: AbortSignal },
): Promise<AnalysisResult> {
  if (provider.mode !== 'simulated')
    throw new InputError('Real AI providers are disabled in Phase 4A. No API call was made.');
  const request = validateRequest(input);
  if (options?.signal?.aborted) throw new InputError('Analysis cancelled.');
  const output = await provider.analyze(structuredClone(request), options);
  if (options?.signal?.aborted) throw new InputError('Analysis cancelled.');
  return validateAnalysis(output, request, provider.id, provider.mode);
}
