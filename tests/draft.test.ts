import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  blankDraft,
  exportDraft,
  importDraft,
  readLocalDraft,
  saveLocalDraft,
  DRAFT_STORAGE_KEY,
  DRAFT_MAX_BYTES,
  type WorkspaceDraft,
} from '../src/lib/ai/draft';
import { liveRequest, liveResult } from './helpers/live-fixture';
import { DeterministicMockProvider, runAnalysis } from '../src/lib/ai/provider';
afterEach(() => vi.unstubAllGlobals());
function draft(): WorkspaceDraft {
  const r = liveRequest();
  return { ...blankDraft(), project: r.project, evidence: r.evidence, step: 1 };
}
describe('complete draft persistence and restoration', () => {
  it('round trips project, exact sources, mode and validated simulation', async () => {
    const d = draft();
    d.result = await runAnalysis(new DeterministicMockProvider(), liveRequest());
    d.step = 2;
    expect(importDraft(exportDraft(d))).toEqual(d);
  });
  it('restores model-generated results as untrusted content, without fact promotion', async () => {
    const d = draft();
    d.result = await liveResult();
    d.mode = 'ai-generated';
    d.step = 2;
    const r = importDraft(exportDraft(d));
    expect(r.result?.mode).toBe('ai-generated');
    expect(r.result?.observations[0].status).toBe('unverified');
  });
  it.each([
    'badJSON',
    'oversize',
    'unknownField',
    'secret',
    'reference',
    'changedQuote',
    'unknownProvider',
  ])('rejects %s complete draft imports', async (kind) => {
    const d = draft();
    d.result = await liveResult();
    let text: string;
    if (kind === 'badJSON') text = '{';
    else if (kind === 'oversize') text = 'x'.repeat(DRAFT_MAX_BYTES + 1);
    else {
      if (kind === 'reference') d.result.observations[0].evidenceIds = ['EV-999'];
      if (kind === 'changedQuote') d.evidence[0].excerpt = 'Changed';
      if (kind === 'unknownProvider') d.result.providerId = 'untrusted';
      text = JSON.stringify({
        ...d,
        ...(kind === 'unknownField'
          ? { unknown: true }
          : kind === 'secret'
            ? { OPENAI_API_KEY: 'test-placeholder' }
            : {}),
      });
    }
    expect(() => importDraft(text)).toThrow();
  });
  it('does not confuse report JSON with complete draft JSON', () => {
    expect(() =>
      importDraft(
        JSON.stringify({
          kind: 'marketlens-simulated-analysis',
          schemaVersion: 1,
          request: liveRequest(),
        }),
      ),
    ).toThrow();
  });
  it('saves and reads only schema-validated draft fields', () => {
    const values = new Map<string, string>();
    vi.stubGlobal('localStorage', {
      getItem: (k: string) => values.get(k) ?? null,
      setItem: (k: string, v: string) => values.set(k, v),
      removeItem: (k: string) => values.delete(k),
    });
    const d = draft();
    expect(saveLocalDraft(d)).toBe('');
    expect(readLocalDraft().draft).toEqual(d);
    expect(values.has(DRAFT_STORAGE_KEY)).toBe(true);
    expect(saveLocalDraft(blankDraft())).toBe('');
    expect(readLocalDraft().found).toBe(false);
  });
  it('reports unavailable/quota-limited browser storage without pretending it saved', () => {
    vi.stubGlobal('localStorage', {
      getItem: () => {
        throw new Error('denied');
      },
      setItem: () => {
        throw new Error('quota');
      },
    });
    expect(readLocalDraft().error).toContain('not been overwritten');
    expect(saveLocalDraft(draft())).toContain('session-only');
  });
  it('preserves corrupted storage for explicit deletion/import recovery', () => {
    const set = vi.fn();
    vi.stubGlobal('localStorage', { getItem: () => '{invalid', setItem: set });
    expect(readLocalDraft().found).toBe(true);
    expect(readLocalDraft().error).not.toBe('');
    expect(set).not.toHaveBeenCalled();
  });
});
