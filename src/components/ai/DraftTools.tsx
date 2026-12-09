import { useState } from 'react';
import { DRAFT_MAX_BYTES, exportDraft, importDraft, type WorkspaceDraft } from '../../lib/ai/draft';
import { downloadText } from '../../lib/ai/export';
import { validationMessage } from '../../lib/ai/input';
export default function DraftTools({
  draft,
  storageError,
  onImport,
  onDelete,
  disabled,
}: {
  draft: WorkspaceDraft;
  storageError: string;
  onImport: (draft: WorkspaceDraft) => void;
  onDelete: () => void;
  disabled: boolean;
}) {
  const [error, setError] = useState('');
  const [confirm, setConfirm] = useState(false);
  return (
    <details className="workspace-guidance draft-tools">
      <summary>Local draft saving and complete backup</summary>
      <p>
        One current project is saved automatically in this browser. Browser storage is not encrypted
        private storage. Do not enter credentials, personal data or confidential information. Other
        users of this browser and extensions may access it.
      </p>
      <p>
        Complete draft JSON includes project context, source IDs, evidence and validated results.
        Import replaces the current saved draft; export a backup first. Report JSON is a different
        format. Imported analysis is untrusted file content, not server attestation.
      </p>
      {!storageError && (
        <p role="status">
          {draft.project ? 'Current project saved locally.' : 'No project saved locally.'}
        </p>
      )}
      {error && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}
      <div className="draft-actions">
        <button
          className="button button-secondary"
          disabled={disabled || !draft.project}
          onClick={() => {
            try {
              downloadText(
                'marketlens-complete-draft.json',
                exportDraft(draft),
                'application/json',
              );
              setError('');
            } catch (e) {
              setError(validationMessage(e));
            }
          }}
        >
          Export complete draft JSON
        </button>
        <label className="file-input">
          Import complete draft JSON
          <input
            type="file"
            accept=".json,application/json"
            disabled={disabled}
            onChange={async (e) => {
              const file = e.target.files?.[0];
              e.target.value = '';
              if (!file) return;
              try {
                if (file.size > DRAFT_MAX_BYTES) throw new Error('size');
                const next = importDraft(await file.text());
                onImport(next);
                setError('');
              } catch (e) {
                setError(
                  file.size > DRAFT_MAX_BYTES
                    ? 'Complete draft JSON is limited to 1.1 MB.'
                    : validationMessage(e),
                );
              }
            }}
          />
        </label>
        <button
          className="button button-secondary"
          disabled={disabled}
          onClick={() => setConfirm(!confirm)}
        >
          Delete saved draft
        </button>
      </div>
      {confirm && (
        <div className="discard-draft">
          <p>
            Delete this browser’s saved draft and clear the current project, evidence and result?
          </p>
          <button
            className="button button-primary"
            disabled={disabled}
            onClick={() => {
              onDelete();
              setConfirm(false);
            }}
          >
            Delete local draft permanently
          </button>
          <button className="button button-secondary" onClick={() => setConfirm(false)}>
            Keep saved draft
          </button>
        </div>
      )}
    </details>
  );
}
