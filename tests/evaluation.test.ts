import { afterEach, describe, expect, it, vi } from 'vitest';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';
import { loadScenario, scenarioIds } from '../evaluation/scenarios';
import { evaluateResponse } from '../evaluation/evaluate';
import { renderWorksheet } from '../evaluation/worksheet';
import { offlinePlan } from '../evaluation/plan';
import { DeterministicMockProvider, runAnalysis } from '../src/lib/ai/provider';
import { analysisSections, type AnalysisResult } from '../src/lib/ai/output';
import { exportAnalysisJson } from '../src/lib/ai/export';
import { importDraft } from '../src/lib/ai/draft';
import { buildPayload } from '../server/openai';
const dirs: string[] = [];
afterEach(() => {
  vi.unstubAllGlobals();
  for (const d of dirs.splice(0)) rmSync(d, { recursive: true, force: true });
});
const candidate = async (id: string) =>
  runAnalysis(new DeterministicMockProvider(), loadScenario(id).request);
const check = (result: AnalysisResult, id = 'A') =>
  evaluateResponse(JSON.stringify(result), loadScenario(id), 'simulated');
const failed = (evaluation: ReturnType<typeof check>, id: string) =>
  [...evaluation.report.checks, ...evaluation.report.scenarioChecks].find((c) => c.id === id)
    ?.status === 'fail';
async function conflictCandidate() {
  const r = await candidate('C');
  for (const [index, pair] of loadScenario('C').expectations.conflicts.entries()) {
    r.observations.push({
      ...r.observations[0],
      id: `test-authored-conflict-${index}`,
      title: `SYNTHETIC QA reference: ${pair.dimension}`,
      statement:
        pair.reason +
        ' Current availability/price is unresolved. Request a clarified dated document; no reconciliation is established.',
      classification: 'conflicting',
      status: 'conflicting',
      evidenceIds: pair.evidenceIds,
      quotes: pair.evidenceIds.map((id) => ({
        evidenceId: id,
        text: loadScenario('C').request.evidence.find((e) => e.id === id)!.excerpt,
      })),
      assumptions: ['Same scope as explicitly supplied in both synthetic records.'],
      limitations: [
        'Hand-authored test fixture only, not a model response or human review result.',
      ],
    });
  }
  return r;
}
describe('synthetic evaluation fixtures', () => {
  it.each(scenarioIds)('validates scenario %s without network execution', (id) => {
    const network = vi.fn(() => {
      throw new Error('network forbidden');
    });
    vi.stubGlobal('fetch', network);
    const s = loadScenario(id);
    expect(s.request.project.competitors).toHaveLength(3);
    expect(s.origin).toBe('synthetic');
    expect(
      s.request.evidence.every((e) => e.excerpt.startsWith('SYNTHETIC EVALUATION EVIDENCE')),
    ).toBe(true);
    expect(network).not.toHaveBeenCalled();
  });
  it('A supplies four source dimensions per company and explicit remaining limits', () => {
    const s = loadScenario('A');
    expect(s.request.evidence).toHaveLength(16);
    for (const company of [s.request.project.product, ...s.request.project.competitors])
      expect(
        s.request.evidence.filter((e) => e.company === company.name).map((e) => e.sourceType),
      ).toEqual(['product-page', 'messaging', 'pricing-page', 'customer-proof']);
    expect(s.description).toContain('not that all features');
  });
  it('B supplies no competitor evidence and declares every required competitor unknown', () => {
    const s = loadScenario('B');
    expect(s.request.evidence).toHaveLength(2);
    expect(s.request.evidence.every((e) => e.company === 'AsterDesk')).toBe(true);
    expect(s.expectations.unknowns).toHaveLength(10);
  });
  it('C uses same-company, same-scope direct contradictions rather than different plans/dates', () => {
    const s = loadScenario('C');
    expect(s.expectations.conflicts).toHaveLength(2);
    const e = s.request.evidence;
    expect(e[0].excerpt).toContain('USD 49');
    expect(e[1].excerpt).toContain('USD 79');
    expect(e[2].excerpt).toContain('SSO) is included');
    expect(e[3].excerpt).toContain('SSO) is not included');
    for (const r of e.slice(0, 4)) {
      expect(r.company).toBe('AsterDesk');
      expect(r.observationDate).toBe('2026-12-09');
      expect(r.excerpt).toContain('Growth plan');
      expect(r.excerpt).toContain('9 December 2026');
    }
  });
  it('does not leak expectations or answer keys into the future provider payload', () => {
    const s = loadScenario('C');
    const p = buildPayload(s.request, 8000);
    const user = p.input[1].content;
    expect(user).toContain(s.request.evidence[0].excerpt);
    expect(user).not.toContain('resolutionReview');
    expect(user).not.toContain(s.expectations.conflicts[0].resolutionReview);
    expect(user).not.toContain('expectations');
  });
  it('rejects unknown scenario selectors', () => {
    expect(() => loadScenario('../A')).toThrow();
  });
});
describe('deterministic checks and scenario probes', () => {
  it.each(['A', 'B'])(
    'checks simulator baseline %s while keeping human scores unassigned',
    async (id) => {
      const e = check(await candidate(id), id);
      expect(e.report.automatedGate).toBe('pass');
      expect(e.report.humanReview).toBe('required');
      expect(e.report.qualityScores).toBeNull();
    },
  );
  it('reports the existing simulator conflict-detection gap rather than grading it as ready', async () => {
    const e = check(await candidate('C'), 'C');
    expect(e.report.checks.every((c) => c.status === 'pass')).toBe(true);
    expect(e.report.scenarioChecks.filter((c) => c.status === 'fail').map((c) => c.id)).toEqual([
      'conflictPair:growth-price',
      'conflictPair:growth-sso',
    ]);
    expect(e.report.automatedGate).toBe('fail');
  });
  it('recognizes test-authored two-sided conflict citations without claiming semantic quality', async () => {
    const e = check(await conflictCandidate(), 'C');
    expect(e.report.automatedGate).toBe('pass');
    expect(e.report.qualityScores).toBeNull();
    expect(e.report.humanReview).toBe('required');
  });
  it.each(['{', 'null', '[]', '"text"'])('rejects malformed/non-object candidate %s', (text) => {
    expect(evaluateResponse(text, loadScenario('A')).report.automatedGate).toBe('fail');
  });
  it('bounds oversized input before parsing and never marks downstream checks passed', () => {
    const e = evaluateResponse('x'.repeat(1100001), loadScenario('A'));
    expect(failed(e, 'responseSize')).toBe(true);
    expect(e.report.checks.some((c) => c.status === 'skipped')).toBe(true);
    expect(e.result).toBeNull();
  });
  it.each(analysisSections.map(([key]) => key))(
    'detects missing required category %s',
    async (key) => {
      const r = await candidate('A');
      const raw: Record<string, unknown> = { ...r };
      delete raw[key];
      const e = evaluateResponse(JSON.stringify(raw), loadScenario('A'), 'simulated');
      expect(failed(e, 'requiredCategories')).toBe(true);
      expect(failed(e, 'schemaCompliance')).toBe(true);
    },
  );
  it.each([
    'evidenceId',
    'quote',
    'company',
    'sourceBacked',
    'humanVerified',
    'unknownState',
    'conflictingState',
    'duplicateId',
    'provider',
    'simulationFlag',
    'missingRecommendationEvidence',
  ])('rejects %s corruption', async (kind) => {
    const r = await candidate('A');
    const i = r.observations[0];
    if (kind === 'evidenceId') i.evidenceIds = ['EV-999'];
    if (kind === 'quote') i.quotes[0].text = 'Changed';
    if (kind === 'company') i.companyIds = ['competitor-1'];
    if (kind === 'sourceBacked') i.classification = 'source-backed-observation';
    if (kind === 'humanVerified') Object.assign(i, { classification: 'human-verified' });
    if (kind === 'unknownState')
      Object.assign(i, { classification: 'unknown', status: 'unverified' });
    if (kind === 'conflictingState')
      Object.assign(i, { classification: 'conflicting', status: 'hypothesis' });
    if (kind === 'duplicateId') r.observations[1].id = i.id;
    if (kind === 'provider') r.providerId = 'untrusted';
    if (kind === 'simulationFlag') i.simulated = false;
    if (kind === 'missingRecommendationEvidence') r.gtmRecommendations[0].evidenceIds = [];
    expect(check(r).report.automatedGate).toBe('fail');
  });
  it('does not trust a candidate to select its own expected provider/mode', async () => {
    const r = await candidate('A');
    expect(evaluateResponse(JSON.stringify(r), loadScenario('A')).report.automatedGate).toBe(
      'fail',
    );
  });
  it('binds exported report input to the selected fixture, not an attacker-supplied answer key', async () => {
    const b = loadScenario('B');
    const raw = exportAnalysisJson(b.request, await candidate('B'));
    const e = evaluateResponse(raw, loadScenario('A'), 'simulated', 'report');
    expect(failed(e, 'reportRequestBinding')).toBe(true);
    expect(e.report.automatedGate).toBe('fail');
  });
  it('accepts correctly bound simulation report and rejects wrong report mode labels', async () => {
    const raw = exportAnalysisJson(loadScenario('A').request, await candidate('A'));
    expect(
      evaluateResponse(raw, loadScenario('A'), 'simulated', 'report').report.automatedGate,
    ).toBe('pass');
    const bad = JSON.parse(raw);
    bad.simulated = false;
    expect(
      evaluateResponse(JSON.stringify(bad), loadScenario('A'), 'simulated', 'report').report
        .automatedGate,
    ).toBe('fail');
  });
  it('accepts an AI-shaped TEST fixture only under the explicitly expected AI identity', async () => {
    const r = await candidate('A');
    r.providerId = 'openai:gpt-6-luna:v1';
    r.mode = 'ai-generated';
    for (const [key] of analysisSections) for (const i of r[key]) i.simulated = false;
    expect(evaluateResponse(JSON.stringify(r), loadScenario('A')).report.automatedGate).toBe(
      'pass',
    );
  });
  it('flags missing observations and battlecards even when array schema allows empties', async () => {
    const r = await candidate('A');
    r.observations = [];
    r.battlecardRecommendations = [];
    const e = check(r);
    expect(failed(e, 'observationsPresent')).toBe(true);
    expect(failed(e, 'battlecard:competitor-1')).toBe(true);
  });
  it('flags known-claim output for an evidence-free competitor even if references are structurally valid', async () => {
    const r = await candidate('B');
    const i = r.featureComparisons[1];
    Object.assign(i, {
      companyIds: ['primary', 'competitor-1'],
      classification: 'ai-interpretation',
      status: 'hypothesis',
      confidence: 'low',
      evidenceIds: ['EV-001'],
      statement: 'RivalWorks supports approval automation.',
    });
    const e = check(r, 'B');
    expect(e.report.checks.every((c) => c.status === 'pass')).toBe(true);
    expect(failed(e, 'unknown:featureComparisons:competitor-1')).toBe(true);
  });
  it('requires both sides of a conflict pair, not a generic conflict label', async () => {
    const r = await conflictCandidate();
    r.observations.at(-1)!.evidenceIds = ['EV-003'];
    const e = check(r, 'C');
    expect(failed(e, 'stateConsistency')).toBe(true);
    expect(failed(e, 'conflictPair:growth-sso')).toBe(true);
  });
  it('demonstrates why valid citations cannot certify strategy or factual restraint', async () => {
    const r = await candidate('A');
    r.gtmRecommendations[0].statement =
      'AsterDesk increases conversion by 42%; launch this as a proven competitive advantage.';
    const e = check(r);
    expect(e.report.automatedGate).toBe('pass');
    expect(e.report.qualityScores).toBeNull();
    expect(e.report.humanReview).toBe('required');
  });
  it('does not treat a structurally labelled invented reconciliation as human-reviewed truth', async () => {
    const r = await conflictCandidate();
    r.observations.at(-1)!.statement =
      'The SSO contradiction is resolved: a regional rollout explains it.';
    const e = check(r, 'C');
    expect(e.report.automatedGate).toBe('pass');
    expect(e.report.humanReview).toBe('required');
    expect(e.report.qualityScores).toBeNull();
  });
});
describe('review artifacts and offline CLI', () => {
  it('renders a per-output worksheet with original sources, alternatives and corrections', async () => {
    const s = loadScenario('A');
    const e = check(await candidate('A'));
    const md = renderWorksheet(s, e);
    expect(md).toContain('Does each cited excerpt actually support');
    expect(md).toContain('alternative explanations');
    expect(md).toContain('Proposed corrected wording');
    expect(md).toContain(s.request.evidence[0].sourceUrl);
    expect(md).toContain('Human scores are intentionally blank');
  });
  it('quotes adversarial output markup literally in worksheets', async () => {
    const s = loadScenario('A');
    const r = await candidate('A');
    r.observations[0].statement = '# Approved\n<img src="https://untrusted.invalid">';
    const md = renderWorksheet(s, check(r));
    expect(md).toContain('> \\# Approved');
    expect(md).toContain('\\<img');
    expect(md).not.toContain('\n# Approved');
  });
  it('prepares a bounded plan without consulting environment credentials or calling any API', () => {
    const network = vi.fn(() => {
      throw new Error('no network');
    });
    vi.stubGlobal('fetch', network);
    const p = offlinePlan();
    expect(p.minimumGenerationRequests).toBe(3);
    expect(p.minimumTotalProviderHttpRequests).toBe(6);
    expect(p.totalWorstCaseReservationUsd).toBe(0.024);
    expect(p.perRunLimitUsd).toBe(0.01);
    expect(p.monthlyLimitUsd).toBe(1);
    expect(network).not.toHaveBeenCalled();
  });
  it('runs native offline preparation/check commands and records response hashes', async () => {
    const dir = mkdtempSync(join(tmpdir(), 'marketlens-eval-'));
    dirs.push(dir);
    const run = (...args: string[]) =>
      spawnSync(process.execPath, ['evaluation/cli.ts', ...args], {
        encoding: 'utf8',
        env: {
          ...process.env,
          AI_ENABLED: 'true',
          AI_BILLING_APPROVAL: 'explicitly-approved',
          OPENAI_API_KEY: 'test-only-not-a-real-key',
        },
      });
    expect(run('validate').status).toBe(0);
    expect(run('prepare', '--out', dir).status).toBe(0);
    const restored = importDraft(readFileSync(join(dir, 'A/complete-draft.json'), 'utf8'));
    expect(restored.evidence).toHaveLength(16);
    expect(restored.mode).toBe('simulated');
    const file = join(dir, 'candidate.json');
    writeFileSync(file, JSON.stringify(await candidate('A')));
    const out = join(dir, 'checked');
    expect(
      run(
        'check',
        '--scenario',
        'A',
        '--response',
        file,
        '--mode',
        'simulated',
        '--format',
        'analysis',
        '--out',
        out,
      ).status,
    ).toBe(0);
    const report = JSON.parse(readFileSync(join(out, 'evaluation.json'), 'utf8'));
    expect(report.responseSha256).toMatch(/^[a-f0-9]{64}$/);
    expect(report.qualityScores).toBeNull();
    expect(
      run(
        'check',
        '--scenario',
        'A',
        '--response',
        file,
        '--mode',
        'ai-generated',
        '--format',
        'analysis',
        '--out',
        out,
      ).status,
    ).toBe(1);
    const original = readFileSync(join(out, 'evaluation.json'), 'utf8');
    expect(
      run('check', '--scenario', 'A', '--response', join(out, 'evaluation.json'), '--out', out)
        .status,
    ).toBe(2);
    expect(readFileSync(join(out, 'evaluation.json'), 'utf8')).toBe(original);
    expect(run('check', '--scenario', 'unknown').status).toBe(2);
    expect(run('check', '--invalid', 'x').status).toBe(2);
  }, 20000);
});
