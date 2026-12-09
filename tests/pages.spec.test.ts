import { describe, expect, it, vi } from 'vitest';
import { deploymentMode, PAGES_BASE } from '../config/deployment';
import { fetchBackendStatus, runRemoteAnalysis } from '../src/lib/ai/public-client';
import { restrictDraftToSimulation } from '../src/lib/ai/public-draft';
import { blankDraft } from '../src/lib/ai/draft';
import { liveRequest, liveResult } from './helpers/live-fixture';
describe('public portfolio build boundary', () => {
  it('uses the exact repository subdirectory only in explicit pages mode', () => {
    expect(PAGES_BASE).toBe('/competitive-intelligence-engine/');
    expect(deploymentMode('pages')).toEqual({ portfolio: true, base: PAGES_BASE });
    for (const mode of ['development', 'production', 'test'])
      expect(deploymentMode(mode)).toEqual({ portfolio: false, base: './' });
  });
  it('cannot issue an API request through the public client even with arbitrary input', async () => {
    const network = vi.spyOn(globalThis, 'fetch').mockRejectedValue(new Error('network forbidden'));
    try {
      await expect(fetchBackendStatus()).rejects.toThrow('unavailable in the public portfolio');
      await expect(runRemoteAnalysis(liveRequest(), new AbortController().signal)).rejects.toThrow(
        'No backend request was made',
      );
      expect(network).not.toHaveBeenCalled();
    } finally {
      network.mockRestore();
    }
  });
  it('retains evidence but clears imported AI results and mode in public builds', async () => {
    const request = liveRequest();
    const d = {
      ...blankDraft(),
      project: request.project,
      evidence: request.evidence,
      result: await liveResult(),
      mode: 'ai-generated' as const,
      step: 2,
    };
    const publicDraft = restrictDraftToSimulation(d, true);
    expect(publicDraft.mode).toBe('simulated');
    expect(publicDraft.result).toBeNull();
    expect(publicDraft.evidence).toEqual(d.evidence);
    expect(publicDraft.project).toEqual(d.project);
    expect(d.mode).toBe('ai-generated');
    expect(d.result).not.toBeNull();
    expect(restrictDraftToSimulation(d, false)).toBe(d);
  });
});
