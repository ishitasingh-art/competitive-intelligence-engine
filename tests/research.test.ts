import { describe, expect, it } from 'vitest';
import { commerceProject } from '../src/data/commerce';
import { demoProject } from '../src/data/demo';
import { validateProject } from '../src/lib/models';
import { completeness, projectReport } from '../src/lib/analysis';

describe('researched project ingestion and separation', () => {
  it('validates a complete, distinct researched project', () => {
    expect(validateProject(commerceProject)).toEqual(commerceProject);
    expect(commerceProject.synthetic).toBe(false);
    expect(commerceProject.evidence).toHaveLength(16);
    expect(new Set(commerceProject.evidence.map((e) => e.url)).size).toBe(10);
    expect(commerceProject.competitors.map((c) => c.name)).toEqual([
      'Salesforce Commerce Cloud',
      'Shopify Plus',
      'Adobe Commerce',
      'BigCommerce',
    ]);
    expect(completeness(commerceProject.competitors)).toEqual({
      total: 40,
      supported: 34,
      percent: 85,
      unknown: 6,
      conflicting: 0,
    });
  });
  it('requires company, source title, excerpt, supported claim and limitations', () => {
    for (const field of ['company', 'title', 'excerpt', 'claimSupported', 'note'] as const) {
      const data = structuredClone(commerceProject);
      data.evidence[0][field] = '';
      expect(() => validateProject(data)).toThrow();
    }
  });
  it('rejects insecure, private and placeholder source URLs', () => {
    for (const url of [
      'http://salesforce.com/',
      'https://localhost/',
      'https://127.0.0.1/',
      'https://store.internal/',
      'https://fake.example/',
      'https://example.com/',
      'https://user:pass@salesforce.com/',
    ]) {
      const data = structuredClone(commerceProject);
      data.evidence[0].url = url;
      expect(() => validateProject(data)).toThrow();
    }
  });
  it('rejects missing dates and publication dates after retrieval', () => {
    const data = structuredClone(commerceProject);
    data.evidence[0].researchDate = '';
    expect(() => validateProject(data)).toThrow();
    const later = structuredClone(commerceProject);
    later.evidence[0].publishedDate = '2027-01-01';
    expect(() => validateProject(later)).toThrow('Publication');
  });
  it('rejects a synthetic source or claim inserted into research and vice versa', () => {
    const data = structuredClone(commerceProject);
    data.evidence[0].synthetic = true;
    expect(() => validateProject(data)).toThrow();
    const mixedClaim = structuredClone(commerceProject);
    mixedClaim.competitors[0].claims[0].synthetic = true;
    expect(() => validateProject(mixedClaim)).toThrow('origin');
    const demo = structuredClone(demoProject);
    demo.evidence[0] = commerceProject.evidence[0];
    expect(() => validateProject(demo)).toThrow();
  });
  it('never promotes assistant source review to human verification', () => {
    expect(commerceProject.evidence.every((e) => e.verificationStatus === 'source-reviewed')).toBe(
      true,
    );
    expect(
      commerceProject.competitors.flatMap((c) => c.claims).some((c) => c.kind === 'human-verified'),
    ).toBe(false);
    const data = structuredClone(commerceProject);
    data.evidence[0].verificationStatus = 'human-verified';
    expect(() => validateProject(data)).toThrow('review metadata');
    const claim = structuredClone(commerceProject);
    claim.competitors[0].claims[0].kind = 'human-verified';
    expect(() => validateProject(claim)).toThrow();
  });
  it('does not resolve claims using evidence that requires verification', () => {
    const data = structuredClone(commerceProject);
    data.evidence[0].verificationStatus = 'requires-verification';
    expect(() => validateProject(data)).toThrow('Unverified');
  });
  it('rejects sources attributed to the wrong company and broken narrative references', () => {
    const data = structuredClone(commerceProject);
    data.evidence[0].company = 'Adobe';
    expect(() => validateProject(data)).toThrow();
    const narrative = structuredClone(commerceProject);
    narrative.summaryEvidenceIds = ['NS-01'];
    expect(() => validateProject(narrative)).toThrow('Unresolved evidence');
  });
  it('supports genuine conflict ingestion without inventing conflicts in the actual case study', () => {
    const data = structuredClone(commerceProject);
    const field = data.competitors[0].claims.find((c) => c.status === 'unknown')!;
    field.kind = 'conflicting';
    field.status = 'conflicting';
    field.evidenceIds = ['SF-01'];
    expect(completeness(validateProject(data).competitors).conflicting).toBe(1);
    // Validator capability only: this mutation is never written to the real project.
    expect(completeness(commerceProject.competitors).conflicting).toBe(0);
    expect(completeness(demoProject.competitors).conflicting).toBe(1);
  });
  it('requires aligned comparison dimensions', () => {
    const data = structuredClone(commerceProject);
    data.competitors[1].claims.pop();
    expect(() => validateProject(data)).toThrow('dimensions');
  });
  it('exports a traceable researched register without synthetic data or fake human review', () => {
    const report = projectReport(commerceProject);
    expect(report).toContain('No human verification has occurred');
    expect(report).toContain('Positioning methodology');
    expect(report).toContain('Research limitations');
    for (const source of commerceProject.evidence)
      for (const value of [
        source.url,
        source.title,
        source.researchDate,
        source.excerpt,
        source.claimSupported!,
        source.verificationStatus,
        source.note,
      ])
        expect(report).toContain(value);
    for (const value of [
      'Northstar',
      'Cartwise',
      'Meridian',
      'Openlane',
      '.example',
      'Fictional research date',
    ])
      expect(report).not.toContain(value);
    expect(projectReport(demoProject)).not.toContain('Salesforce Commerce Cloud');
    expect(report).toContain('Target audience:');
    expect(report).toContain('not an achieved result');
  });
});
