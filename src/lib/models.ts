import { z } from 'zod';

export const trustKinds = [
  'source-backed',
  'human-verified',
  'vendor-claim',
  'ai-interpretation',
  'recommendation',
  'unknown',
  'conflicting',
] as const;
export const trustLabels: Record<(typeof trustKinds)[number], string> = {
  'source-backed': 'Source-backed observation',
  'human-verified': 'Human-verified fact',
  'vendor-claim': 'Vendor claim',
  'ai-interpretation': 'AI interpretation',
  recommendation: 'Strategic recommendation',
  unknown: 'Unknown',
  conflicting: 'Conflicting information',
};
const id = z.string().min(1);
const ids = z.array(id);
const evidenceSchema = z.object({
  id,
  competitorId: id,
  title: z.string(),
  url: z.url(),
  excerpt: z.string(),
  researchDate: z.iso.date(),
  publishedDate: z.iso.date().nullable(),
  synthetic: z.literal(true),
  kind: z.enum(['pricing', 'product', 'messaging', 'proof']),
  note: z.string(),
});
const claimSchema = z
  .object({
    id,
    label: z.string(),
    value: z.string(),
    kind: z.enum(trustKinds),
    status: z.enum(['supported', 'unknown', 'conflicting']),
    evidenceIds: ids,
    synthetic: z.literal(true),
  })
  .superRefine((claim, ctx) => {
    if (claim.status === 'supported' && claim.evidenceIds.length === 0)
      ctx.addIssue({ code: 'custom', message: 'Supported claims require evidence IDs' });
    if (claim.kind === 'human-verified')
      ctx.addIssue({ code: 'custom', message: 'Synthetic demo claims cannot be human-verified' });
    if ((claim.kind === 'unknown' || claim.kind === 'conflicting') && claim.status !== claim.kind)
      ctx.addIssue({ code: 'custom', message: 'Unknown and conflict states must be preserved' });
  });
const competitorSchema = z.object({
  id,
  name: z.string(),
  initials: z.string(),
  color: z.enum(['indigo', 'teal', 'amber', 'rose']),
  role: z.enum(['baseline', 'competitor']),
  archetype: z.string(),
  description: z.string(),
  headline: z.string(),
  audience: z.string(),
  themes: z.array(z.string()),
  strength: z.string(),
  watchout: z.string(),
  evidenceIds: ids,
  claims: z.array(claimSchema),
  positioning: z.object({
    selfServe: z.number().min(0).max(100),
    flexibility: z.number().min(0).max(100),
  }),
});
const opportunitySchema = z.object({
  id,
  title: z.string(),
  segment: z.string(),
  description: z.string(),
  confidence: z.enum(['Moderate', 'Low']),
  confidenceRationale: z.string(),
  evidenceIds: ids,
  assumption: z.string(),
  validation: z.string(),
  impact: z.string(),
});
const recommendationSchema = z.object({
  id,
  title: z.string(),
  category: z.enum(['Messaging', 'Campaign', 'Enablement', 'Content']),
  priority: z.enum(['P1', 'P2', 'P3']),
  effort: z.string(),
  rationale: z.string(),
  action: z.string(),
  experiment: z.string(),
  metric: z.string(),
  evidenceIds: ids,
});
const battlecardSchema = z.object({
  competitorId: id,
  summary: z.string(),
  wins: z.array(z.string()),
  losses: z.array(z.string()),
  objections: z.array(z.object({ question: z.string(), answer: z.string() })),
  discovery: z.array(z.string()),
  statement: z.string(),
  evidenceIds: ids,
});
export const projectSchema = z.object({
  id,
  name: z.string(),
  category: z.string(),
  synthetic: z.literal(true),
  snapshotDate: z.iso.date(),
  productId: id,
  summary: z.string(),
  competitors: z.array(competitorSchema),
  evidence: z.array(evidenceSchema),
  opportunities: z.array(opportunitySchema),
  recommendations: z.array(recommendationSchema),
  battlecards: z.array(battlecardSchema),
});
export type DemoProject = z.infer<typeof projectSchema>;
export type Competitor = DemoProject['competitors'][number];
export type Evidence = DemoProject['evidence'][number];
export type Claim = Competitor['claims'][number];
export type Opportunity = DemoProject['opportunities'][number];

export function validateProject(input: unknown): DemoProject {
  const project = projectSchema.parse(input);
  const competitorIds = new Set(project.competitors.map((c) => c.id));
  const evidenceIds = new Set(project.evidence.map((e) => e.id));
  const records = [
    ...project.competitors,
    ...project.evidence,
    ...project.opportunities,
    ...project.recommendations,
  ];
  const recordIds = records.map((r) => r.id);
  if (new Set(recordIds).size !== recordIds.length) throw new Error('Duplicate record IDs');
  const claimIds = project.competitors.flatMap((c) => c.claims.map((claim) => claim.id));
  if (new Set(claimIds).size !== claimIds.length) throw new Error('Duplicate claim IDs');
  if (
    !competitorIds.has(project.productId) ||
    project.competitors.filter((c) => c.role === 'baseline').length !== 1 ||
    project.competitors.find((c) => c.id === project.productId)?.role !== 'baseline'
  )
    throw new Error('One valid product baseline is required');
  if (
    project.battlecards.length !==
      project.competitors.filter((c) => c.role === 'competitor').length ||
    new Set(project.battlecards.map((b) => b.competitorId)).size !== project.battlecards.length
  )
    throw new Error('Each competitor requires one battlecard');
  for (const source of project.evidence) {
    if (!competitorIds.has(source.competitorId)) throw new Error('Unknown evidence owner');
    const host = new URL(source.url).hostname;
    if (!host.endsWith('.example'))
      throw new Error('Synthetic sources must use reserved .example domains');
    if (source.researchDate > project.snapshotDate)
      throw new Error('Source date exceeds snapshot date');
  }
  const linkedRecords = [
    ...project.competitors,
    ...project.competitors.flatMap((c) => c.claims),
    ...project.opportunities,
    ...project.recommendations,
    ...project.battlecards,
  ];
  for (const record of linkedRecords) {
    for (const reference of record.evidenceIds)
      if (!evidenceIds.has(reference)) throw new Error(`Unresolved evidence: ${reference}`);
  }
  for (const competitor of project.competitors)
    for (const claim of competitor.claims) {
      if (
        claim.evidenceIds.some(
          (reference) =>
            project.evidence.find((e) => e.id === reference)?.competitorId !== competitor.id,
        )
      )
        throw new Error('Claim evidence belongs to another competitor');
    }
  for (const card of project.battlecards)
    if (!competitorIds.has(card.competitorId) || card.competitorId === project.productId)
      throw new Error('Invalid battlecard competitor');
  return project;
}
