import { z } from 'zod';
import { projectInputSchema, evidenceRecordSchema, validateRequest, InputError } from './input.ts';
import { analysisResultSchema, validateAnalysis } from './output.ts';
import { LIVE_PROVIDER_ID } from './live-contract.ts';
export const DRAFT_STORAGE_KEY = 'marketlens.local-draft.v1';
export const DRAFT_MAX_BYTES = 1100000;
const schema = z
  .object({
    kind: z.literal('marketlens-complete-draft'),
    schemaVersion: z.literal(1),
    project: projectInputSchema.nullable(),
    evidence: z.array(evidenceRecordSchema).max(40),
    result: analysisResultSchema.nullable(),
    mode: z.enum(['simulated', 'ai-generated']),
    step: z.number().int().min(0).max(2),
  })
  .strict();
export type WorkspaceDraft = z.infer<typeof schema>;
export const blankDraft = (): WorkspaceDraft => ({
  kind: 'marketlens-complete-draft',
  schemaVersion: 1,
  project: null,
  evidence: [],
  result: null,
  mode: 'simulated',
  step: 0,
});
export function validateDraft(input: unknown): WorkspaceDraft {
  const d = schema.parse(input);
  if (!d.project) {
    if (d.evidence.length || d.result || d.step !== 0)
      throw new InputError('A draft without a project cannot contain evidence or results.');
    return d;
  }
  const request = validateRequest({ schemaVersion: 1, project: d.project, evidence: d.evidence });
  d.project = request.project;
  d.evidence = request.evidence;
  if (d.result) {
    const expected = d.result.mode === 'simulated' ? 'deterministic-mock-v1' : LIVE_PROVIDER_ID;
    if (d.result.providerId !== expected) throw new InputError('Unknown draft analysis provider.');
    d.result = validateAnalysis(d.result, request, expected, d.result.mode);
  }
  return d;
}
export function exportDraft(draft: WorkspaceDraft) {
  return JSON.stringify(validateDraft(draft), null, 2);
}
export function importDraft(text: string) {
  if (new TextEncoder().encode(text).byteLength > DRAFT_MAX_BYTES)
    throw new InputError('Complete draft JSON is limited to 1.1 MB.');
  let raw: unknown;
  try {
    raw = JSON.parse(text);
  } catch {
    throw new InputError('The complete draft file is not valid JSON.');
  }
  return validateDraft(raw);
}
export function readLocalDraft() {
  try {
    const raw = localStorage.getItem(DRAFT_STORAGE_KEY);
    return { draft: raw ? importDraft(raw) : blankDraft(), error: '', found: raw !== null };
  } catch {
    return {
      draft: blankDraft(),
      error:
        'Saved draft could not be read or validated. It has not been overwritten. Delete it or import a valid complete draft to recover.',
      found: true,
    };
  }
}
export function saveLocalDraft(draft: WorkspaceDraft) {
  try {
    if (draft.project) localStorage.setItem(DRAFT_STORAGE_KEY, exportDraft(draft));
    else localStorage.removeItem(DRAFT_STORAGE_KEY);
    return '';
  } catch {
    return 'Browser storage is unavailable or full. Changes are session-only; export a complete draft before closing.';
  }
}
