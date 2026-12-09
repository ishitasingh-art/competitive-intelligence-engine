import { z } from 'zod';

export const INPUT_LIMITS = Object.freeze({
  competitors: 3,
  records: 40,
  excerpt: 4000,
  totalExcerpt: 40000,
  jsonBytes: 200000,
});
export const sourceTypes = [
  'product-page',
  'pricing-page',
  'documentation',
  'messaging',
  'customer-proof',
  'user-notes',
  'other',
] as const;
export const verificationStatuses = [
  'unverified',
  'vendor-claim',
  'requires-verification',
] as const;
export function todayDate() {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date());
}
export const publicUrlSchema = z
  .string()
  .trim()
  .min(1, 'Enter a website URL.')
  .max(2048)
  .superRefine((text, ctx) => {
    try {
      const url = new URL(text);
      const host = url.hostname.toLowerCase();
      if (
        url.protocol !== 'https:' ||
        url.username ||
        url.password ||
        /[\s\\]/.test(text) ||
        !/^(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+(?:[a-z]{2,}|xn--[a-z0-9-]{2,})$/i.test(host) ||
        host.length > 253 ||
        host.split('.').some((label) => label.length > 63) ||
        host === 'localhost' ||
        ['.localhost', '.local', '.internal', '.test', '.invalid', '.example'].some((suffix) =>
          host.endsWith(suffix),
        )
      )
        throw new Error();
    } catch {
      ctx.addIssue({
        code: 'custom',
        message:
          'Use a public HTTPS URL without credentials, spaces, IP addresses or local/test hostnames. URLs are references only; no page is fetched.',
      });
    }
  });
const name = z.string().trim().min(1, 'Enter a company name.').max(80);
const companyInput = z.object({ name, website: publicUrlSchema }).strict();
export const projectInputSchema = z
  .object({
    product: companyInput
      .extend({ description: z.string().trim().min(1, 'Describe your product.').max(2000) })
      .strict(),
    competitors: z.array(companyInput).max(INPUT_LIMITS.competitors),
    targetCustomer: z.string().trim().min(1, 'Describe the target customer.').max(500),
    researchObjective: z.string().trim().min(1, 'Enter a research objective.').max(1000),
  })
  .strict()
  .superRefine((data, ctx) => {
    const names = [data.product, ...data.competitors].map((c) => c.name.toLowerCase());
    if (new Set(names).size !== names.length)
      ctx.addIssue({
        code: 'custom',
        path: ['competitors'],
        message: 'Product and competitor names must be distinct (ignoring case).',
      });
  });
export type ResearchProject = z.infer<typeof projectInputSchema>;
export function projectCompanies(project: ResearchProject) {
  return [
    { id: 'primary', ...project.product },
    ...project.competitors.map((company, i) => ({ id: `competitor-${i + 1}`, ...company })),
  ];
}
export const evidenceInputSchema = z
  .object({
    company: name,
    sourceUrl: publicUrlSchema,
    sourceTitle: z.string().trim().min(1, 'Enter the source title.').max(160),
    excerpt: z.string().trim().min(1, 'Paste a supporting excerpt.').max(INPUT_LIMITS.excerpt),
    observationDate: z.iso.date(),
    publicationDate: z.iso.date().nullable().optional().default(null),
    sourceType: z.enum(sourceTypes),
    verificationStatus: z.enum(verificationStatuses),
  })
  .strict();
export const evidenceRecordSchema = evidenceInputSchema
  .extend({ id: z.string().regex(/^EV-\d{3}$/) })
  .strict();
export type EvidenceInput = z.input<typeof evidenceInputSchema>;
export type UserEvidence = z.infer<typeof evidenceRecordSchema>;
export const evidenceImportSchema = z
  .object({
    schemaVersion: z.literal(1),
    evidence: z.array(evidenceInputSchema).min(1).max(INPUT_LIMITS.records),
  })
  .strict();
export function validationMessage(error: unknown) {
  if (error instanceof z.ZodError)
    return error.issues
      .map((issue) => `${issue.path.join('.') || 'Input'}: ${issue.message}`)
      .join('\n');
  return error instanceof InputError
    ? error.message
    : 'The input could not be processed. Check the required fields and try again.';
}
export class InputError extends Error {}
function fingerprint(e: z.infer<typeof evidenceInputSchema>) {
  const url = new URL(e.sourceUrl);
  url.hash = '';
  url.searchParams.sort();
  return [
    e.company.toLowerCase(),
    url.toString(),
    e.excerpt.replace(/\s+/g, ' ').toLowerCase(),
  ].join('|');
}
function validateRecords(records: UserEvidence[], project: ResearchProject, referenceDate: string) {
  const names = projectCompanies(project).map((c) => c.name.toLowerCase());
  const fingerprints = new Set<string>();
  const ids = new Set<string>();
  for (const e of records) {
    if (!names.includes(e.company.toLowerCase()))
      throw new InputError(
        'Every evidence company must match the primary product or a named competitor.',
      );
    if (e.observationDate > referenceDate)
      throw new InputError('Observation dates cannot be in the future.');
    if (e.publicationDate && e.publicationDate > e.observationDate)
      throw new InputError('Publication date cannot be after observation date.');
    if (fingerprints.has(fingerprint(e)))
      throw new InputError(
        'Duplicate evidence: the same company, URL and excerpt are already present. Nothing was imported.',
      );
    if (ids.has(e.id)) throw new InputError('Evidence IDs must be unique.');
    fingerprints.add(fingerprint(e));
    ids.add(e.id);
  }
  if (
    records.length > INPUT_LIMITS.records ||
    records.reduce((n, e) => n + e.excerpt.length, 0) > INPUT_LIMITS.totalExcerpt
  )
    throw new InputError(
      'Limit reached: at most 40 records and 40,000 excerpt characters per project.',
    );
}
export function ingestEvidence(
  projectInput: unknown,
  existingInput: unknown,
  incoming: unknown,
  referenceDate = todayDate(),
): UserEvidence[] {
  const project = projectInputSchema.parse(projectInput);
  const existing = z.array(evidenceRecordSchema).parse(existingInput);
  const additions = z.array(evidenceInputSchema).min(1).max(INPUT_LIMITS.records).parse(incoming);
  validateRecords(existing, project, referenceDate);
  const offset = existing.reduce((max, e) => Math.max(max, Number(e.id.slice(3))), 0);
  const records = [
    ...existing,
    ...additions.map((e, i) => ({
      ...e,
      company:
        projectCompanies(project).find((c) => c.name.toLowerCase() === e.company.toLowerCase())
          ?.name || e.company,
      id: `EV-${String(offset + i + 1).padStart(3, '0')}`,
    })),
  ];
  validateRecords(records, project, referenceDate);
  return records;
}
export function importEvidenceJson(
  text: string,
  project: ResearchProject,
  existing: UserEvidence[],
  referenceDate = todayDate(),
) {
  if (new TextEncoder().encode(text).byteLength > INPUT_LIMITS.jsonBytes)
    throw new InputError('JSON import is limited to 200 KB.');
  let data: unknown;
  try {
    data = JSON.parse(text);
  } catch {
    throw new InputError(
      'Invalid JSON. Check quotes, commas and brackets. No records were imported.',
    );
  }
  const batch = evidenceImportSchema.parse(data);
  return ingestEvidence(project, existing, batch.evidence, referenceDate);
}
export const analysisRequestSchema = z
  .object({
    schemaVersion: z.literal(1),
    project: projectInputSchema,
    evidence: z.array(evidenceRecordSchema).max(INPUT_LIMITS.records),
  })
  .strict();
export type AnalysisRequest = z.infer<typeof analysisRequestSchema>;
export function validateRequest(input: unknown, referenceDate = todayDate()): AnalysisRequest {
  const request = analysisRequestSchema.parse(input);
  request.evidence = request.evidence.map((e) => ({
    ...e,
    company:
      projectCompanies(request.project).find(
        (c) => c.name.toLowerCase() === e.company.toLowerCase(),
      )?.name || e.company,
  }));
  validateRecords(request.evidence, request.project, referenceDate);
  return request;
}
