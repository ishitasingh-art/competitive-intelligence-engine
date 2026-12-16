import { useCallback, useEffect, useRef, useState } from 'react';
import { BookOpen, CalendarDays, ChevronRight, FileText, Search, X } from 'lucide-react';
import type { Ref } from 'react';
import type { Project } from '../lib/models';
import { filterEvidence, formatDate } from '../lib/analysis';
import { evidenceUses } from '../lib/presentation/evidence-uses';
import { Badge, CompanyMark } from './ui';

export default function EvidenceViewer({
  project,
  selection,
  onClose,
  suspended = false,
}: {
  project: Project;
  selection: string[] | null;
  onClose: () => void;
  suspended?: boolean;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);
  const closeTimer = useRef<number | undefined>(undefined);
  const previousCompact = useRef<boolean | null>(null);
  const previousScope = useRef<string | null>(null);
  const [compact, setCompact] = useState(() => window.matchMedia('(max-width: 1099px)').matches);
  const close = useCallback(() => {
    if (closeTimer.current !== undefined) return;
    const finish = () => {
      closeTimer.current = undefined;
      dialog.current?.classList.remove('is-closing');
      dialog.current?.close();
      onClose();
      if (returnFocus.current?.isConnected) returnFocus.current.focus({ preventScroll: true });
      else document.getElementById('main-content')?.focus({ preventScroll: true });
    };
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) finish();
    else {
      dialog.current?.classList.add('is-closing');
      closeTimer.current = window.setTimeout(finish, 140);
    }
  }, [onClose]);

  useEffect(() => {
    const media = window.matchMedia('(max-width: 1099px)');
    const update = () => setCompact(media.matches);
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    const element = dialog.current;
    if (!element) return;
    window.clearTimeout(closeTimer.current);
    closeTimer.current = undefined;
    element.classList.remove('is-closing');
    if (suspended) {
      element.close();
      return;
    }
    if (selection === null) {
      previousScope.current = null;
      const wasOpen = element.open;
      element.close();
      if (wasOpen) document.getElementById('main-content')?.focus({ preventScroll: true });
      return;
    }
    const active = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    if (active && active !== document.body && !element.contains(active))
      returnFocus.current = active;
    const changingMode = element.open && previousCompact.current !== compact;
    if (changingMode) element.close();
    if (!element.open) {
      if (compact) element.showModal();
      else element.show();
      if (changingMode && active && element.contains(active)) active.focus({ preventScroll: true });
      else closeButton.current?.focus({ preventScroll: true });
    }
    const scope = JSON.stringify(selection);
    if (previousScope.current !== scope) element.scrollTop = 0;
    previousScope.current = scope;
    previousCompact.current = compact;
  }, [selection, compact, suspended]);

  useEffect(() => {
    if (selection === null || suspended) return;
    const escape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      const frontModal = document.querySelector('dialog:modal');
      if (frontModal && frontModal !== dialog.current) return;
      event.preventDefault();
      close();
    };
    document.addEventListener('keydown', escape);
    const overflow = document.body.style.overflow;
    if (compact) document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', escape);
      if (compact) document.body.style.overflow = overflow;
    };
  }, [selection, compact, close, suspended]);

  useEffect(() => {
    const element = dialog.current;
    return () => {
      window.clearTimeout(closeTimer.current);
      element?.close();
    };
  }, []);

  return (
    <dialog
      className={`evidence-dialog evidence-explorer ${compact ? 'evidence-modal' : 'evidence-dock'}`}
      ref={dialog}
      aria-labelledby="evidence-title"
      aria-modal={compact ? true : undefined}
      onCancel={(event) => {
        event.preventDefault();
        close();
      }}
      onClick={(event) => {
        if (compact && event.target === event.currentTarget) close();
      }}
    >
      {selection !== null && (
        <EvidenceContent
          key={JSON.stringify(selection)}
          project={project}
          selection={selection}
          compact={compact}
          close={close}
          closeButton={closeButton}
        />
      )}
    </dialog>
  );
}

// Scope-keyed content resets search/selection for every newly cited group, while
// the outer dialog retains focus, modal semantics and transition lifecycle.
function EvidenceContent({
  project,
  selection,
  compact,
  close,
  closeButton,
}: {
  project: Project;
  selection: string[];
  compact: boolean;
  close: () => void;
  closeButton: Ref<HTMLButtonElement>;
}) {
  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const matching = filterEvidence(project, query).filter(
    (e) => !selection.length || selection.includes(e.id),
  );
  const selected = matching.find((e) => e.id === selectedId) || matching[0];
  const company = selected && project.competitors.find((c) => c.id === selected.competitorId)!;
  return (
    <div className="evidence-content">
      <header className="evidence-header">
        <div>
          <span className="eyebrow">
            Evidence explorer · {compact ? 'Context retained' : 'Alongside your research'}
          </span>
          <h2 id="evidence-title">
            <BookOpen size={22} /> Evidence library
          </h2>
        </div>
        <button
          ref={closeButton}
          className="icon-button"
          onClick={close}
          aria-label="Close evidence viewer"
        >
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
          placeholder={project.synthetic ? 'Search demo evidence…' : 'Search researched evidence…'}
          aria-label={project.synthetic ? 'Search demo evidence' : 'Search researched evidence'}
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
      </label>
      <p className="evidence-scope">
        {selection?.length ? 'Cited source group' : 'All project sources'} · Search stays within
        this scope
      </p>
      <div className="evidence-layout">
        <nav
          className="evidence-list"
          aria-label={project.synthetic ? 'Demo source records' : 'Researched source records'}
        >
          <span className="eyebrow" role="status">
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
            <span className="eyebrow source-excerpt-label">
              {project.synthetic
                ? 'INVENTED SUPPORTING EXCERPT'
                : 'SUPPORTING EXCERPT · ELLIPSES OMIT INTERVENING TEXT'}
            </span>
            <blockquote>{selected.excerpt}</blockquote>
            <div className="source-note">
              <FileText size={18} />
              <p>{selected.note}</p>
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
                  <a href={selected.url} target="_blank" rel="noreferrer noopener">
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
            <h4>
              {project.synthetic
                ? 'Where this demo evidence is used'
                : 'Where this evidence is used'}
            </h4>
            <p className="evidence-relation-note">
              These records cite this source. Citation presence does not prove that every
              interpretation is correct.
            </p>
            <ul className="usage-list">
              {evidenceUses(project, selected.id).map((use) => (
                <li key={use.id}>
                  <span>{use.label}</span>
                  <Badge>{use.type}</Badge>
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
  );
}
