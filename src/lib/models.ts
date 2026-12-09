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
const humanReviewSchema = z.object({
  reviewer: z.string().min(1),
  reviewedAt: z.iso.date(),
  method: z.literal('human-review'),
  notes: z.string().min(1),
});
const evidenceSchema = z.object({
  id,
  competitorId: id,
  title: z.string(),
  url: z.url(),
  excerpt: z.string(),
  researchDate: z.iso.date(),
  publishedDate: z.iso.date().nullable(),
  synthetic: z.boolean(),
  kind: z.enum(['pricing', 'product', 'messaging', 'proof', 'ai', 'integration']),
  company: z.string().optional(),
  claimSupported: z.string().optional(),
  verificationStatus: z
    .enum(['synthetic', 'source-reviewed', 'requires-verification', 'human-verified'])
    .default('synthetic'),
  sourceType: z.enum(['official-product', 'official-pricing', 'vendor-proof']).optional(),
  humanReview: humanReviewSchema.optional(),
  note: z.string(),
});
const claimSchema = z
  .object({
    id,
    label: z.string(),
    value: z.string(),
    kind: z.enum(trustKinds),
    humanReview: humanReviewSchema.optional(),
    status: z.enum(['supported', 'unknown', 'conflicting']),
    evidenceIds: ids,
    synthetic: z.boolean(),
  })
  .superRefine((claim, ctx) => {
    if (claim.status === 'supported' && claim.evidenceIds.length === 0)
      ctx.addIssue({ code: 'custom', message: 'Supported claims require evidence IDs' });
    if (claim.kind === 'human-verified' && (claim.synthetic || !claim.humanReview))
      ctx.addIssue({
        code: 'custom',
        message:
          'Human verification requires human review; synthetic claims cannot be human-verified',
      });
    if ((claim.kind === 'unknown' || claim.kind === 'conflicting') && claim.status !== claim.kind)
      ctx.addIssue({ code: 'custom', message: 'Unknown and conflict states must be preserved' });
  });
const competitorSchema = z.object({
  id,
  name: z.string(),
  company: z.string().optional(),
  positioningRationale: z.string().optional(),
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
  targetAudience: z.string().optional(),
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
const projectShape = {
  id,
  name: z.string(),
  category: z.string(),
  synthetic: z.boolean(),
  snapshotDate: z.iso.date(),
  productId: id,
  summary: z.string(),
  competitors: z.array(competitorSchema),
  evidence: z.array(evidenceSchema),
  opportunities: z.array(opportunitySchema),
  recommendations: z.array(recommendationSchema),
  battlecards: z.array(battlecardSchema),
  summaryEvidenceIds: ids.optional(),
  overviewInsights: z
    .array(z.object({ title: z.string(), body: z.string(), evidenceIds: ids }))
    .optional(),
  positioningMethodology: z.string().optional(),
  narrative: z
    .object({
      title: z.string(),
      body: z.string(),
      statement: z.string(),
      caveat: z.string(),
      evidenceIds: ids,
    })
    .optional(),
  researchLimitations: z.array(z.string()).optional(),
};
export const projectSchema = z.discriminatedUnion('synthetic', [
  z.object({
    ...projectShape,
    synthetic: z.literal(true),
    evidence: z.array(evidenceSchema.extend({ synthetic: z.literal(true) })),
  }),
  z.object({
    ...projectShape,
    synthetic: z.literal(false),
    evidence: z.array(evidenceSchema.extend({ synthetic: z.literal(false) })),
    summaryEvidenceIds: ids.min(1),
    overviewInsights: z
      .array(z.object({ title: z.string(), body: z.string(), evidenceIds: ids.min(1) }))
      .min(1),
    positioningMethodology: z.string().min(1),
    narrative: projectShape.narrative.unwrap(),
    researchLimitations: z.array(z.string()).min(1),
  }),
]);
export type Project = z.infer<typeof projectSchema>;
export type DemoProject = Extract<Project, { synthetic: true }>;
export type ResearchedProject = Extract<Project, { synthetic: false }>;
export type Competitor = Project['competitors'][number];
export type Evidence = Project['evidence'][number];
export type Claim = Competitor['claims'][number];
export type Opportunity = Project['opportunities'][number];

export function validateProject(input: unknown): Project {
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
  const dimensions = project.competitors[0].claims
    .map((c) => c.label)
    .sort()
    .join('|');
  if (
    project.competitors.some(
      (c) =>
        new Set(c.claims.map((f) => f.label)).size !== c.claims.length ||
        c.claims
          .map((f) => f.label)
          .sort()
          .join('|') !== dimensions,
    )
  )
    throw new Error('Competitors must share unique comparison dimensions');
  for (const source of project.evidence) {
    if (!competitorIds.has(source.competitorId)) throw new Error('Unknown evidence owner');
    const host = new URL(source.url).hostname;
    if (project.synthetic && !host.endsWith('.example'))
      throw new Error('Synthetic sources must use reserved .example domains');
    if (source.synthetic !== project.synthetic)
      throw new Error('Evidence origin must match project origin');
    if (project.synthetic && source.verificationStatus !== 'synthetic')
      throw new Error('Synthetic evidence cannot have researched verification');
    if (!project.synthetic) {
      const url = new URL(source.url);
      const owner = project.competitors.find((c) => c.id === source.competitorId)!;
      if (
        url.protocol !== 'https:' ||
        url.username ||
        url.password ||
        host.endsWith('.example') ||
        host === 'localhost' ||
        ['.local', '.internal', '.test', '.invalid', '.localhost'].some((suffix) =>
          host.endsWith(suffix),
        ) ||
        ['example.com', 'example.org', 'example.net'].includes(host) ||
        !/^[a-z0-9.-]+\.[a-z]{2,}$/i.test(host)
      )
        throw new Error('Researched sources require a public HTTPS URL');
      if (
        !source.title.trim() ||
        !source.excerpt.trim() ||
        !source.note.trim() ||
        !source.company ||
        source.company !== owner.company ||
        !source.claimSupported?.trim() ||
        !source.sourceType ||
        source.verificationStatus === 'synthetic'
      )
        throw new Error('Researched source metadata is incomplete');
      if (source.verificationStatus === 'human-verified' && !source.humanReview)
        throw new Error('Human verification requires actual review metadata');
    }
    if (source.publishedDate && source.publishedDate > source.researchDate)
      throw new Error('Publication date exceeds retrieval date');
    if (source.researchDate > project.snapshotDate)
      throw new Error('Source date exceeds snapshot date');
  }
  const linkedRecords = [
    ...project.competitors,
    ...project.competitors.flatMap((c) => c.claims),
    ...project.opportunities,
    ...project.recommendations,
    ...project.battlecards,
    { evidenceIds: project.summaryEvidenceIds || [] },
    ...(project.overviewInsights || []),
    ...(project.narrative ? [project.narrative] : []),
  ];
  for (const record of linkedRecords) {
    for (const reference of record.evidenceIds)
      if (!evidenceIds.has(reference)) throw new Error(`Unresolved evidence: ${reference}`);
  }
  for (const competitor of project.competitors)
    for (const claim of competitor.claims) {
      if (
        claim.kind === 'human-verified' &&
        claim.evidenceIds.some(
          (reference) =>
            project.evidence.find((e) => e.id === reference)?.verificationStatus !==
            'human-verified',
        )
      )
        throw new Error('Human-verified claims require human-reviewed evidence');
      if (claim.synthetic !== project.synthetic)
        throw new Error('Claim origin must match project origin');
      if (
        !project.synthetic &&
        claim.status === 'supported' &&
        claim.evidenceIds.some(
          (reference) =>
            project.evidence.find((e) => e.id === reference)?.verificationStatus ===
            'requires-verification',
        )
      )
        throw new Error('Unverified sources cannot support a resolved claim');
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
  if (!project.synthetic) {
    if (project.competitors.some((c) => !c.company || !c.positioningRationale))
      throw new Error('Researched competitors need company and positioning rationale');
    if (project.recommendations.some((r) => !r.targetAudience || !r.evidenceIds.length))
      throw new Error('Recommendations need target audience and evidence');
  }
  return project;
}
