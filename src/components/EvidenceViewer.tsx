import { useEffect, useRef, useState } from 'react';
import { BookOpen, CalendarDays, ChevronRight, FileText, Search, X } from 'lucide-react';
import type { Project } from '../lib/models';
import { filterEvidence, formatDate } from '../lib/analysis';
import { Badge, CompanyMark } from './ui';

export default function EvidenceViewer({
  project,
  selection,
  onClose,
}: {
  project: Project;
  selection: string[] | null;
  onClose: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (selection !== null && !dialog.current?.open) dialog.current?.showModal();
    else if (selection === null && dialog.current?.open) dialog.current?.close();
  }, [selection]);
  const matching = filterEvidence(project, query).filter(
    (e) => !selection?.length || selection.includes(e.id),
  );
  const selected = matching.find((e) => e.id === selectedId) || matching[0];
  const company = selected && project.competitors.find((c) => c.id === selected.competitorId)!;
  function close() {
    setQuery('');
    setSelectedId(null);
    onClose();
  }
  return (
    <dialog
      className="evidence-dialog"
      ref={dialog}
      onCancel={close}
      onClose={close}
      aria-labelledby="evidence-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) close();
      }}
    >
      <div className="evidence-content">
        <header className="evidence-header">
          <div>
            <span className="eyebrow">THE REASON BEHIND THE INSIGHT</span>
            <h2 id="evidence-title">
              <BookOpen size={22} /> Evidence library
            </h2>
          </div>
          <button className="icon-button" onClick={close} aria-label="Close evidence viewer">
            <X size={21} />
          </button>
        </header>
        <div className="evidence-disclaimer">
          <Badge tone="purple">
            {project.synthetic ? 'Entirely synthetic' : 'Public source · Not human-verified'}
          </Badge>
          <p>
            {project.synthetic
              ? 'These excerpts, URLs, and dates are invented. No pages were fetched and no facts were verified.'
              : 'Selected official public materials were reviewed by the coding assistant. Vendor statements are not independent verification; interpretations and recommendations are separate.'}
          </p>
        </div>
        <label className="search-field">
          <Search size={17} />
          <input
            ref={inputRef}
            autoFocus
            placeholder={
              project.synthetic ? 'Search demo evidence…' : 'Search researched evidence…'
            }
            aria-label={project.synthetic ? 'Search demo evidence' : 'Search researched evidence'}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </label>
        <div className="evidence-layout">
          <nav
            className="evidence-list"
            aria-label={project.synthetic ? 'Demo source records' : 'Researched source records'}
          >
            <span className="eyebrow">
              {matching.length} {project.synthetic ? 'DEMO RECORDS' : 'SOURCE RECORDS'}
            </span>
            {matching.map((e) => (
              <button
                key={e.id}
                className={e.id === selected?.id ? 'selected' : ''}
                onClick={() => setSelectedId(e.id)}
                aria-pressed={e.id === selected?.id}
              >
                <span className="evidence-id">{e.id}</span>
                <span>{e.title}</span>
                <ChevronRight size={14} />
              </button>
            ))}
          </nav>
          {selected && company ? (
            <article className="source-detail" tabIndex={0} aria-label="Selected evidence details">
              <div className="inline-heading">
                <CompanyMark company={company} small />
                <div>
                  <h3>{selected.title}</h3>
                  <span className="muted">
                    {selected.id} · {selected.kind}
                  </span>
                </div>
              </div>
              <div className="source-url">
                <span className="eyebrow">
                  {project.synthetic
                    ? 'MOCK SOURCE IDENTIFIER · NOT A LIVE LINK'
                    : 'PUBLIC SOURCE URL · OPENS IN A NEW TAB'}
                </span>
                <code>
                  {project.synthetic ? (
                    selected.url
                  ) : (
                    <a href={selected.url} target="_blank" rel="noreferrer">
                      {selected.url}
                    </a>
                  )}
                </code>
              </div>
              <div className="source-dates">
                <span>
                  <CalendarDays size={15} />{' '}
                  {project.synthetic ? 'Fictional research date:' : 'Retrieval date:'}{' '}
                  {formatDate(selected.researchDate)}
                </span>
                <span>
                  Publication date:{' '}
                  {selected.publishedDate ? formatDate(selected.publishedDate) : 'Not provided'}
                </span>
              </div>
              {!project.synthetic && (
                <div className="source-note">
                  <p>
                    <strong>Company:</strong> {selected.company}
                    <br />
                    <strong>Supports:</strong> {selected.claimSupported}
                    <br />
                    <strong>Verification:</strong> {selected.verificationStatus} · No human review
                    <br />
                    <strong>Source type:</strong> {selected.sourceType}
                  </p>
                </div>
              )}
              <span className="eyebrow">
                {project.synthetic
                  ? 'INVENTED SUPPORTING EXCERPT'
                  : 'SUPPORTING EXCERPT · ELLIPSES OMIT INTERVENING TEXT'}
              </span>
              <blockquote>{selected.excerpt}</blockquote>
              <div className="source-note">
                <FileText size={18} />
                <p>{selected.note}</p>
              </div>
              <h4>
                {project.synthetic
                  ? 'Where this demo evidence is used'
                  : 'Where this evidence is used'}
              </h4>
              <ul className="usage-list">
                {project.competitors
                  .flatMap((c) => c.claims)
                  .filter((c) => c.evidenceIds.includes(selected.id))
                  .map((c) => (
                    <li key={c.id}>
                      {c.label}
                      <Badge tone={c.status === 'conflicting' ? 'rose' : 'neutral'}>
                        {c.status === 'conflicting'
                          ? 'Conflicting'
                          : project.synthetic
                            ? 'Synthetic'
                            : c.kind === 'vendor-claim'
                              ? 'Vendor claim'
                              : 'Source-backed'}
                      </Badge>
                    </li>
                  ))}
                {project.opportunities
                  .filter((o) => o.evidenceIds.includes(selected.id))
                  .map((o) => (
                    <li key={o.id}>
                      {o.title}
                      <Badge>Hypothesis</Badge>
                    </li>
                  ))}
                {project.recommendations
                  .filter((r) => r.evidenceIds.includes(selected.id))
                  .map((r) => (
                    <li key={r.id}>
                      {r.title}
                      <Badge>Recommendation</Badge>
                    </li>
                  ))}
              </ul>
              <p className="footnote">
                Evidence coverage is not truth verification. Future live reports must preserve this
                traceability while distinguishing source observations, vendor claims, and human
                review.
              </p>
            </article>
          ) : (
            <div className="inline-empty">
              <Search size={24} />
              <h3>No matching evidence</h3>
              <p>Try a platform name, topic, or source ID.</p>
              <button
                className="button button-secondary"
                onClick={() => {
                  setQuery('');
                  inputRef.current?.focus();
                }}
              >
                Clear search
              </button>
            </div>
          )}
        </div>
      </div>
    </dialog>
  );
}
