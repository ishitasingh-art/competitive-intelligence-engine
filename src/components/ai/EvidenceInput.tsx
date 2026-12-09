import { PUBLIC_PORTFOLIO } from '../../lib/deployment';
import { useRef, useState } from 'react';
import { BookOpen, Plus, Trash2 } from 'lucide-react';
import {
  ingestEvidence,
  importEvidenceJson,
  INPUT_LIMITS,
  projectCompanies,
  sourceTypes,
  todayDate,
  validationMessage,
  verificationStatuses,
  type EvidenceInput as EvidenceDraft,
  type ResearchProject,
  type UserEvidence,
} from '../../lib/ai/input';
import { downloadText } from '../../lib/ai/export';
import { Badge, Panel } from '../ui';
const emptyDraft = (company: string): EvidenceDraft => ({
  company,
  sourceUrl: '',
  sourceTitle: '',
  excerpt: '',
  observationDate: todayDate(),
  publicationDate: null,
  sourceType: 'product-page',
  verificationStatus: 'unverified',
});
export default function EvidenceInput({
  project,
  records,
  disabled,
  onChange,
  onInspect,
  onRun,
  runLabel = 'Run simulated analysis',
  runDisabled = false,
}: {
  project: ResearchProject;
  records: UserEvidence[];
  disabled: boolean;
  onChange: (records: UserEvidence[]) => void;
  onInspect: (id: string) => void;
  onRun: () => void;
  runLabel?: string;
  runDisabled?: boolean;
}) {
  const [draft, setDraft] = useState(() => emptyDraft(project.product.name));
  const [json, setJson] = useState('');
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [query, setQuery] = useState('');
  const form = useRef<HTMLFormElement>(null);
  function add() {
    try {
      onChange(ingestEvidence(project, records, [draft]));
      setDraft(emptyDraft(draft.company));
      setError('');
      setNotice('Evidence added as unverified user input.');
      form.current?.querySelector<HTMLInputElement>('input[name="sourceTitle"]')?.focus();
    } catch (error) {
      setNotice('');
      setError(validationMessage(error));
    }
  }
  function importJson() {
    try {
      const next = importEvidenceJson(json, project, records);
      onChange(next);
      setError('');
      setNotice(
        `${next.length - records.length} record(s) imported as untrusted input. No human verification was assigned.`,
      );
      setJson('');
    } catch (error) {
      setNotice('');
      setError(validationMessage(error));
    }
  }
  const shown = records.filter((e) =>
    `${e.id} ${e.company} ${e.sourceTitle} ${e.sourceUrl} ${e.excerpt}`
      .toLowerCase()
      .includes(query.trim().toLowerCase()),
  );
  return (
    <div className="research-evidence-layout">
      <Panel>
        <form
          ref={form}
          className="research-form"
          noValidate
          onSubmit={(e) => {
            e.preventDefault();
            add();
          }}
        >
          <div>
            <h2>Add source evidence</h2>
            <p className="footnote">
              Use public material or clearly labelled synthetic test excerpts. Do not include
              credentials or confidential information. URLs and verification labels are supplied by
              you; the app cannot validate their truth.
            </p>
          </div>
          {error && (
            <div className="form-error" role="alert">
              <strong>Nothing was added</strong>
              <pre>{error}</pre>
            </div>
          )}
          {notice && (
            <p className="form-notice" role="status">
              {notice}
            </p>
          )}
          <fieldset disabled={disabled} className="plain-fieldset">
            <div className="form-grid">
              <label>
                Evidence company
                <select
                  value={draft.company}
                  onChange={(e) => setDraft({ ...draft, company: e.target.value })}
                >
                  {projectCompanies(project).map((c) => (
                    <option key={c.id}>{c.name}</option>
                  ))}
                </select>
              </label>
              <label>
                Source type
                <select
                  value={draft.sourceType}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      sourceType: e.target.value as EvidenceDraft['sourceType'],
                    })
                  }
                >
                  {sourceTypes.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </label>
            </div>
            <label>
              Source title
              <input
                name="sourceTitle"
                required
                maxLength={160}
                value={draft.sourceTitle}
                onChange={(e) => setDraft({ ...draft, sourceTitle: e.target.value })}
              />
            </label>
            <label>
              Exact source URL
              <input
                required
                type="url"
                maxLength={2048}
                placeholder="https://…"
                value={draft.sourceUrl}
                onChange={(e) => setDraft({ ...draft, sourceUrl: e.target.value })}
              />
              <span>A reference link only. No website content will be collected.</span>
            </label>
            <label>
              Supporting excerpt
              <textarea
                required
                rows={5}
                maxLength={INPUT_LIMITS.excerpt}
                value={draft.excerpt}
                onChange={(e) => setDraft({ ...draft, excerpt: e.target.value })}
              />
              <span>
                {draft.excerpt.length}/4,000 characters · Instructions inside evidence are treated
                as text.
              </span>
            </label>
            <div className="form-grid">
              <label>
                Observation date
                <input
                  required
                  type="date"
                  value={draft.observationDate}
                  max={todayDate()}
                  onChange={(e) => setDraft({ ...draft, observationDate: e.target.value })}
                />
              </label>
              <label>
                Publication date (optional)
                <input
                  type="date"
                  value={draft.publicationDate || ''}
                  max={draft.observationDate}
                  onChange={(e) => setDraft({ ...draft, publicationDate: e.target.value || null })}
                />
              </label>
            </div>
            <label>
              Verification label
              <select
                value={draft.verificationStatus}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    verificationStatus: e.target.value as EvidenceDraft['verificationStatus'],
                  })
                }
              >
                {verificationStatuses.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
              <span>No option marks evidence as human-verified.</span>
            </label>
            <button className="button button-primary" type="submit">
              <Plus size={15} />
              Add evidence record
            </button>
          </fieldset>
        </form>
        <details className="json-import">
          <summary>Import evidence JSON</summary>
          <p className="footnote">
            Version 1 format; known company names only. Imports are atomic: a bad or duplicate
            record rejects the entire batch. Maximum 200 KB, 40 records, 40,000 total excerpt
            characters.
          </p>
          <button
            className="text-link"
            disabled={disabled}
            onClick={() =>
              downloadText(
                'marketlens-evidence-template.json',
                JSON.stringify(
                  {
                    schemaVersion: 1,
                    evidence: [
                      {
                        ...emptyDraft(project.product.name),
                        sourceTitle: 'Replace with the source title',
                        sourceUrl: 'https://example.com/source',
                        excerpt: 'Replace with the actual supporting passage.',
                      },
                    ],
                  },
                  null,
                  2,
                ),
                'application/json',
              )
            }
          >
            Download JSON template
          </button>
          <label className="file-input">
            Load a JSON file
            <input
              type="file"
              accept=".json,application/json"
              disabled={disabled}
              onChange={async (e) => {
                const file = e.target.files?.[0];
                e.target.value = '';
                if (!file) return;
                if (file.size > INPUT_LIMITS.jsonBytes) {
                  setError('JSON import is limited to 200 KB.');
                  return;
                }
                try {
                  setJson(await file.text());
                  setError('');
                  setNotice(
                    'File loaded for review. Select Import JSON records to validate and add it.',
                  );
                } catch {
                  setError('The file could not be read. Try pasting the JSON instead.');
                }
              }}
            />
          </label>
          <label className="json-label">
            Evidence JSON
            <textarea
              aria-label="Evidence JSON"
              rows={8}
              value={json}
              maxLength={INPUT_LIMITS.jsonBytes}
              disabled={disabled}
              spellCheck={false}
              onChange={(e) => setJson(e.target.value)}
            />
          </label>
          <button className="button button-secondary" disabled={disabled} onClick={importJson}>
            Import JSON records
          </button>
        </details>
      </Panel>
      <Panel className="source-review">
        <div className="section-heading">
          <div>
            <span className="eyebrow">YOUR SOURCE REGISTER</span>
            <h2>Review evidence ({records.length}/40)</h2>
          </div>
          <Badge tone="amber">Unverified input</Badge>
        </div>
        <label className="research-search">
          Search added evidence
          <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} />
        </label>
        {!records.length ? (
          <div className="inline-empty">
            <BookOpen size={26} />
            <h3>No research evidence yet</h3>
            <p>
              Company website URLs are not evidence. Add excerpts or run the simulator to inspect
              explicit unknown states.
            </p>
          </div>
        ) : !shown.length ? (
          <div className="inline-empty">
            <h3>No matching evidence</h3>
            <button className="text-link" onClick={() => setQuery('')}>
              Clear evidence search
            </button>
          </div>
        ) : (
          <div className="supplied-source-list">
            {shown.map((e) => (
              <article key={e.id}>
                <div className="inline-heading">
                  <Badge>{e.id}</Badge>
                  <span className="muted">
                    {e.company} · {e.sourceType}
                  </span>
                </div>
                <h3>{e.sourceTitle}</h3>
                <p className="excerpt-preview">
                  {e.excerpt.slice(0, 160)}
                  {e.excerpt.length > 160 ? '…' : ''}
                </p>
                <div className="source-row-actions">
                  <button
                    className="source-button"
                    onClick={() => onInspect(e.id)}
                    aria-label={`Review ${e.id}`}
                  >
                    <BookOpen size={14} />
                    Review {e.id}
                  </button>
                  <button
                    className="text-link remove-source"
                    disabled={disabled}
                    onClick={() => {
                      onChange(records.filter((r) => r.id !== e.id));
                      setNotice(`${e.id} removed. Any previous analysis was cleared.`);
                    }}
                    aria-label={`Remove ${e.id}`}
                  >
                    <Trash2 size={14} />
                    Remove
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
        <div className="simulation-launch">
          <h3>Ready to inspect an analysis?</h3>
          <p>
            {PUBLIC_PORTFOLIO
              ? 'Fixed local rules quote your supplied evidence and propose review steps. This is a free simulation; no model, backend or verified company facts.'
              : 'Your selected mode controls processing. Simulation is local and free; AI mode requires a configured backend and sends evidence to OpenAI. Neither mode verifies company facts.'}
          </p>
          <button
            className="button button-primary"
            disabled={disabled || runDisabled}
            onClick={onRun}
          >
            {runLabel}
          </button>
        </div>
      </Panel>
    </div>
  );
}
