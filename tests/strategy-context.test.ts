import { describe, it, expect } from 'vitest';
import { demoProject } from '../src/data/demo';
import { commerceProject } from '../src/data/commerce';
import { strategySources, recommendationAudience } from '../src/lib/presentation/strategy-context';

describe('strategy context preserves explicit evidence and missing values', () => {
  it('retains the requested citation order and original source objects', () => {
    const ids = ['BC-02', 'SF-02', 'SP-02'];
    const sources = strategySources(commerceProject, ids);
    expect(sources.map((s) => s.id)).toEqual(ids);
    expect(sources[1]).toBe(commerceProject.evidence.find((s) => s.id === 'SF-02'));
  });
  it('never substitutes a company-wide source or a conflict record for a missing citation', () => {
    expect(strategySources(demoProject, ['unknown-id'])).toEqual([]);
    expect(strategySources(demoProject, ['OL-01']).map((s) => s.id)).toEqual(['OL-01']);
    expect(strategySources(demoProject, ['OL-01']).some((s) => s.id === 'OL-04')).toBe(false);
  });
  it('does not attach related opportunities, claims or new analytical links to cited records', () => {
    const record = strategySources(
      commerceProject,
      commerceProject.recommendations[0].evidenceIds,
    )[0];
    expect(record).not.toHaveProperty('opportunity');
    expect(record).not.toHaveProperty('causedBy');
    expect(record).toEqual(commerceProject.evidence.find((s) => s.id === record.id));
  });
  it('preserves absent recommendation audiences without inferring the baseline audience', () => {
    expect(demoProject.recommendations.every((r) => recommendationAudience(r) === null)).toBe(true);
    expect(recommendationAudience(commerceProject.recommendations[0])).toBe(
      commerceProject.recommendations[0].targetAudience,
    );
  });
  it('does not mutate analytical inputs, confidence, priority, metrics or excerpts', () => {
    const before = JSON.stringify([commerceProject, demoProject]);
    for (const project of [commerceProject, demoProject])
      for (const record of project.recommendations) {
        recommendationAudience(record);
        strategySources(project, record.evidenceIds);
      }
    expect(JSON.stringify([commerceProject, demoProject])).toBe(before);
  });
});
