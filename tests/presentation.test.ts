import { describe, expect, it } from 'vitest';
import { commerceProject } from '../src/data/commerce';
import { demoProject } from '../src/data/demo';
import { briefingFindings } from '../src/lib/presentation/briefing';
import { evidenceUses } from '../src/lib/presentation/evidence-uses';

describe('read-only briefing and evidence presentation', () => {
  it('retains the authored research findings and order without adding a score', () => {
    expect(briefingFindings(commerceProject)).toBe(commerceProject.overviewInsights);
    expect(briefingFindings(commerceProject)[0].title).toBe(
      'Procurement features are a shared competitive territory',
    );
    expect(briefingFindings(commerceProject)[0]).not.toHaveProperty('confidence');
    expect(briefingFindings(commerceProject)[0]).not.toHaveProperty('score');
  });
  it('retains the pre-existing synthetic observations with valid source ownership', () => {
    const findings = briefingFindings(demoProject);
    expect(findings).toHaveLength(2);
    expect(findings[0].evidenceIds).toEqual(['MD-01', 'NS-01']);
    for (const finding of findings)
      for (const id of finding.evidenceIds)
        expect(demoProject.evidence.some((source) => source.id === id && source.synthetic)).toBe(
          true,
        );
  });
  it('indexes actual citations across overview, narrative, battlecards and recommendations', () => {
    const uses = evidenceUses(commerceProject, 'SF-03');
    for (const type of [
      'Company profile',
      'Overview interpretation',
      'Positioning hypothesis',
      'Sales interpretation',
      'Recommendation',
    ])
      expect(uses.some((use) => use.type === type)).toBe(true);
    expect(new Set(uses.map((use) => use.id)).size).toBe(uses.length);
    expect(evidenceUses(commerceProject, 'does-not-exist')).toEqual([]);
    expect(
      evidenceUses(commerceProject, 'SF-02').some((use) => use.label.startsWith('Shopify Plus ·')),
    ).toBe(false);
  });
  it('does not turn synthetic conflicting claims into resolved facts in the usage list', () => {
    const claim = demoProject.competitors
      .flatMap((c) => c.claims)
      .find((c) => c.status === 'conflicting')!;
    const use = evidenceUses(demoProject, claim.evidenceIds[0]).find(
      (use) => use.id === `claim:${claim.id}`,
    );
    expect(use?.type).toContain('Conflicting information');
    expect(use?.type).not.toContain('Source-backed');
  });
  it('leaves records, calculations, excerpts and exported inputs untouched', () => {
    const before = JSON.stringify([commerceProject, demoProject]);
    for (const project of [commerceProject, demoProject]) {
      briefingFindings(project);
      project.evidence.forEach((source) => evidenceUses(project, source.id));
    }
    expect(JSON.stringify([commerceProject, demoProject])).toBe(before);
  });
});
