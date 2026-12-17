import { describe, expect, it } from 'vitest';
import { demoProject } from '../src/data/demo';
import { commerceProject } from '../src/data/commerce';
import { researchGaps } from '../src/lib/presentation/research-gaps';

describe('existing research gaps remain research gaps', () => {
  it('retains the four unknowns and one unresolved synthetic conflict without promoting vendor claims', () => {
    const gaps = researchGaps(demoProject);
    expect(gaps).toHaveLength(5);
    expect(gaps.filter(({ claim }) => claim.status === 'unknown')).toHaveLength(4);
    expect(gaps.filter(({ claim }) => claim.status === 'conflicting')).toHaveLength(1);
    expect(researchGaps(demoProject, 'cartwise')).toEqual([]);
    expect(
      demoProject.competitors
        .find((c) => c.id === 'cartwise')!
        .claims.find((c) => c.label === 'Customer proof')!.kind,
    ).toBe('vendor-claim');
  });
  it('filters conflicts using the claim owner and retains only its existing source references', () => {
    const [gap] = researchGaps(demoProject, 'openlane', 'conflicting');
    expect(gap.company.id).toBe('openlane');
    expect(gap.claim.label).toBe('Account pricing');
    expect(gap.claim.value).toBe('Conflicting availability statements');
    expect(gap.claim.evidenceIds).toEqual(['OL-04']);
    expect(gap.claim.kind).toBe('conflicting');
    expect(researchGaps(demoProject, 'northstar', 'conflicting')).toEqual([]);
  });
  it('finds a source ID or claim text within the selected scope without inventing results', () => {
    expect(researchGaps(demoProject, 'all', 'all', '  ol-04  ')).toHaveLength(1);
    expect(
      researchGaps(demoProject, 'northstar', 'unknown', 'approval')[0].claim.evidenceIds,
    ).toEqual([]);
    expect(researchGaps(demoProject, 'northstar', 'unknown', 'OL-04')).toEqual([]);
    expect(researchGaps(demoProject, 'all', 'all', 'unrecorded capability')).toEqual([]);
  });
  it('keeps researched implementation uncertainty separate from company-level source support', () => {
    const [gap] = researchGaps(commerceProject, 'salesforce', 'unknown', 'Implementation cost');
    expect(gap.claim.value).toBe('Unknown; scope-specific estimate required');
    expect(gap.claim.evidenceIds).toEqual([]);
    expect(gap.company.evidenceIds).toContain('SF-01');
    expect(researchGaps(commerceProject, 'all', 'conflicting')).toEqual([]);
  });
  it('returns original records without altering stored claims, coordinates or excerpts', () => {
    const before = JSON.stringify([demoProject, commerceProject]);
    for (const project of [demoProject, commerceProject]) {
      for (const { company, claim } of researchGaps(project)) {
        expect(project.competitors).toContain(company);
        expect(company.claims).toContain(claim);
      }
    }
    expect(JSON.stringify([demoProject, commerceProject])).toBe(before);
  });
});
