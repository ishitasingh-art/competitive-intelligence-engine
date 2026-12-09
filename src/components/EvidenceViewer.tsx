import { useEffect, useRef, useState } from 'react';
import { BookOpen, CalendarDays, ChevronRight, FileText, Search, X } from 'lucide-react';
import type { DemoProject } from '../lib/models';
import { filterEvidence, formatDate } from '../lib/analysis';
import { Badge, CompanyMark } from './ui';

export default function EvidenceViewer({
  project,
  selection,
  onClose,
}: {
  project: DemoProject;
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
          <Badge tone="purple">Entirely synthetic</Badge>
          <p>
            These excerpts, URLs, and dates are invented. No pages were fetched and no facts were
            verified.
          </p>
        </div>
        <label className="search-field">
          <Search size={17} />
          <input
            ref={inputRef}
            autoFocus
            placeholder="Search demo evidence…"
            aria-label="Search demo evidence"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </label>
        <div className="evidence-layout">
          <nav className="evidence-list" aria-label="Demo source records">
            <span className="eyebrow">{matching.length} DEMO RECORDS</span>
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
                <span className="eyebrow">MOCK SOURCE IDENTIFIER · NOT A LIVE LINK</span>
                <code>{selected.url}</code>
              </div>
              <div className="source-dates">
                <span>
                  <CalendarDays size={15} /> Fictional research date:{' '}
                  {formatDate(selected.researchDate)}
                </span>
                <span>
                  Publication date:{' '}
                  {selected.publishedDate ? formatDate(selected.publishedDate) : 'Not provided'}
                </span>
              </div>
              <span className="eyebrow">INVENTED SUPPORTING EXCERPT</span>
              <blockquote>{selected.excerpt}</blockquote>
              <div className="source-note">
                <FileText size={18} />
                <p>{selected.note}</p>
              </div>
              <h4>Where this demo evidence is used</h4>
              <ul className="usage-list">
                {project.competitors
                  .flatMap((c) => c.claims)
                  .filter((c) => c.evidenceIds.includes(selected.id))
                  .map((c) => (
                    <li key={c.id}>
                      {c.label}
                      <Badge tone={c.status === 'conflicting' ? 'rose' : 'neutral'}>
                        {c.status === 'conflicting' ? 'Conflicting' : 'Synthetic'}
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
