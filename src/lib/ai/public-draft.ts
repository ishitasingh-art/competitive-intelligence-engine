import type { WorkspaceDraft } from './draft';
export function restrictDraftToSimulation(
  draft: WorkspaceDraft,
  portfolio: boolean,
): WorkspaceDraft {
  if (!portfolio) return draft;
  return {
    ...draft,
    mode: 'simulated',
    result: draft.result?.mode === 'ai-generated' ? null : draft.result,
  };
}
