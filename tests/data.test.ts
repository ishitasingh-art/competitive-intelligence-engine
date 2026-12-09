import { describe, expect, it } from 'vitest';
import { demoProject } from '../src/data/demo';
import { projectSchema, validateProject } from '../src/lib/models';
import { completeness, demoReport, filterEvidence, formatDate } from '../src/lib/analysis';

describe('evidence and trust contracts', () => {
  it('validates the complete demo and gives each competitor a battlecard', () => {
    expect(validateProject(demoProject)).toEqual(demoProject);
    expect(demoProject.battlecards).toHaveLength(3);
    expect(demoProject.evidence).toHaveLength(15);
  });
  it('preserves unknown and conflict states rather than inferring absence', () => {
    const totals = completeness(demoProject.competitors);
    expect(totals).toEqual({ supported: 23, total: 28, percent: 82, unknown: 4, conflicting: 1 });
    const disputed = demoProject.competitors
      .find((c) => c.id === 'openlane')!
      .claims.find((c) => c.label === 'Account pricing')!;
    expect(disputed.status).toBe('conflicting');
    expect(disputed.evidenceIds).toEqual(['OL-04']);
    expect(completeness([]).percent).toBe(0);
  });
  it('rejects a supported claim without a supporting reference', () => {
    const data = structuredClone(demoProject);
    data.competitors[0].claims[0].evidenceIds = [];
    expect(() => validateProject(data)).toThrow();
  });
  it('rejects broken evidence links in a strategic recommendation', () => {
    const data = structuredClone(demoProject);
    data.recommendations[0].evidenceIds = ['missing-source'];
    expect(() => validateProject(data)).toThrow('Unresolved evidence');
  });
  it('rejects evidence attributed to the wrong company', () => {
    const data = structuredClone(demoProject);
    data.competitors[0].claims[0].evidenceIds = ['CW-02'];
    expect(() => validateProject(data)).toThrow('another competitor');
  });
  it('rejects duplicate records that would make references ambiguous', () => {
    const data = structuredClone(demoProject);
    data.evidence[1].id = data.evidence[0].id;
    expect(() => validateProject(data)).toThrow('Duplicate');
  });
  it('rejects real domains and human verification in synthetic fixtures', () => {
    const data = structuredClone(demoProject);
    data.evidence[0].url = 'https://real-company.com/pricing';
    expect(() => validateProject(data)).toThrow('.example');
    const second = structuredClone(demoProject);
    second.competitors[0].claims[0].kind = 'human-verified';
    expect(() => validateProject(second)).toThrow();
  });
  it('requires an accurate baseline and research chronology', () => {
    const data = structuredClone(demoProject);
    data.productId = 'cartwise';
    expect(() => validateProject(data)).toThrow('baseline');
    const second = structuredClone(demoProject);
    second.evidence[0].researchDate = '2027-01-01';
    expect(() => validateProject(second)).toThrow('snapshot');
  });
  it('requires synthetic labels at the record level', () => {
    const data = structuredClone(demoProject) as unknown as { evidence: { synthetic: boolean }[] };
    data.evidence[0].synthetic = false;
    expect(projectSchema.safeParse(data).success).toBe(false);
  });
});

describe('research helpers and demo export', () => {
  it('searches company names, topics, excerpts and mock URLs', () => {
    expect(filterEvidence(demoProject, '  MERIDIAN  ')).toHaveLength(4);
    expect(filterEvidence(demoProject, 'overages').map((e) => e.id)).toEqual(['OL-02']);
    expect(filterEvidence(demoProject, 'nothing matches here')).toEqual([]);
  });
  it('formats research dates in a stable timezone', () => {
    expect(formatDate('2026-12-01')).toBe('1 Dec 2026');
  });
  it('exports all modules with visible synthetic labels and traceable references', () => {
    const report = demoReport(demoProject);
    expect(report).toContain('ALL companies, claims');
    expect(report).toContain('No live research or AI generation was performed');
    for (const section of [
      'Executive summary',
      'Benchmarking',
      'Positioning',
      'Opportunity hypotheses',
      'Sales battlecards',
      'GTM recommendations',
      'Evidence appendix',
    ])
      expect(report).toContain(`## ${section}`);
    for (const source of demoProject.evidence) {
      expect(report).toContain(source.id);
      expect(report).toContain(source.url);
    }
    expect(report).toContain('not an achieved result');
    expect(report).toContain('Copyright');
  });
});
