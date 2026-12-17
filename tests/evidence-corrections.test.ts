import { readFileSync } from 'node:fs';
import { expect, it } from 'vitest';
import { commerceProject } from '../src/data/commerce';
import { demoReport } from '../src/lib/analysis';

const approved = JSON.parse(readFileSync('docs/phase7c/corrections.json', 'utf8')).corrections;
it('keeps all three corrected statements tied to their original company and evidence IDs', () => {
  const card = commerceProject.battlecards.find((b) => b.competitorId === 'shopify')!;
  expect(
    card.objections.find((o) => o.question === 'Is Shopify missing serious B2B capabilities?')!
      .answer,
  ).toBe(approved[0].new);
  expect(card.evidenceIds).toEqual(approved[0].evidenceIds);
  for (const [companyId, label, correction] of [
    ['adobe', 'Integrations', approved[1]],
    ['shopify', 'Account pricing', approved[2]],
  ] as const) {
    const claim = commerceProject.competitors
      .find((c) => c.id === companyId)!
      .claims.find((c) => c.label === label)!;
    expect(claim.value).toBe(correction.new);
    expect(claim.evidenceIds).toEqual(correction.evidenceIds);
  }
  for (const correction of approved) {
    for (const id of correction.evidenceIds)
      expect(commerceProject.evidence.some((e) => e.id === id)).toBe(true);
    const source = commerceProject.evidence.find((e) => e.id === correction.directSupportId)!;
    expect(source.competitorId).toBe(correction.id.startsWith('adobe') ? 'adobe' : 'shopify');
  }
});
it('keeps the specific supporting text in the retained excerpts, without inferring absent capabilities', () => {
  const shopify = commerceProject.evidence.find((e) => e.id === 'SP-01')!;
  const adobe = commerceProject.evidence.find((e) => e.id === 'AC-02')!;
  expect(shopify.excerpt).toContain('Customer-specific catalogs');
  expect(shopify.excerpt).toContain('approve before fulfilling');
  expect(adobe.excerpt).toContain('App Builder, API Mesh, webhooks, and events');
  // These lexical checks protect the reviewed wording contract, not vendor truth or semantic completeness.
  for (const correction of approved) {
    expect(demoReport(commerceProject)).toContain(correction.new);
    expect(demoReport(commerceProject)).not.toContain(correction.old);
  }
});
