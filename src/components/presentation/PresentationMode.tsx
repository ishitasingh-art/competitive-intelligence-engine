import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, BookOpen, X } from 'lucide-react';
import type { Project } from '../../lib/models';
import { SyntheticContext } from '../../lib/project-context';
import { formatDate } from '../../lib/analysis';
import EvidenceViewer from '../EvidenceViewer';
import ChapterNavigation from './ChapterNavigation';
import { chapters } from './chapters';
import PresentationChapters from './PresentationChapters';
import './presentation.css';

type Projects = { demo: Project; research: Project };
export default function PresentationMode({
  projects,
  initialProject,
  onExit,
}: {
  projects: Projects;
  initialProject: keyof Projects;
  onExit: () => void;
}) {
  const [projectId, setProjectId] = useState(initialProject);
  return (
    <div
      className="presentation-root"
      onKeyDown={(e) => {
        if (
          e.key !== 'Escape' ||
          e.defaultPrevented ||
          e.target instanceof HTMLSelectElement ||
          document.querySelector('.presentation-root dialog[open]')
        )
          return;
        e.preventDefault();
        onExit();
      }}
    >
      <a
        className="presentation-skip"
        href="#presentation-chapter-title"
        onClick={(e) => {
          e.preventDefault();
          document.getElementById('presentation-chapter-title')?.focus();
        }}
      >
        Skip chapter navigation
      </a>
      <header className="presentation-masthead">
        <div className="presentation-brand">
          <BookOpen size={20} />
          <span>
            MarketLens <small>Intelligence in focus</small>
          </span>
        </div>
        <label className="presentation-project">
          Presentation project
          <select
            value={projectId}
            onChange={(e) => setProjectId(e.target.value as keyof Projects)}
          >
            <option value="demo">Commerce landscape · Synthetic</option>
            <option value="research">B2B commerce · Public-source research</option>
          </select>
        </label>
        <button className="presentation-exit" onClick={onExit}>
          <X size={18} /> Exit presentation
        </button>
      </header>
      <p className="presentation-return-note">
        Project changes apply to this presentation only. Exit restores your workspace.
      </p>
      <SyntheticContext.Provider value={projects[projectId].synthetic}>
        <PresentationSession
          key={projects[projectId].id}
          project={projects[projectId]}
          onExit={onExit}
        />
      </SyntheticContext.Provider>
    </div>
  );
}
function PresentationSession({ project, onExit }: { project: Project; onExit: () => void }) {
  const [chapter, setChapter] = useState(0);
  const [companyId, setCompanyId] = useState(project.productId);
  const [opportunityId, setOpportunityId] = useState(project.opportunities[0]?.id ?? '');
  const [recommendationId, setRecommendationId] = useState(project.recommendations[0]?.id ?? '');
  const [selection, setSelection] = useState<string[] | null>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const company = project.competitors.find((c) => c.id === companyId) ?? project.competitors[0];
  useEffect(() => {
    window.scrollTo(0, 0);
    heading.current?.focus({ preventScroll: true });
    heading.current?.scrollIntoView({ block: 'nearest' });
  }, [chapter]);
  function navigate(next: number) {
    if (next === chapter) return;
    setSelection(null);
    setChapter(Math.max(0, Math.min(next, chapters.length - 1)));
  }
  return (
    <div
      className={`presentation-session presentation-chapter-${chapter}${selection !== null ? ' presentation-evidence-open' : ''}`}
    >
      <ChapterNavigation chapter={chapter} onChange={navigate} />
      <main className="presentation-main" aria-labelledby="presentation-chapter-title">
        <header className="presentation-chapter-header">
          <div>
            <h1 id="presentation-chapter-title" tabIndex={-1} ref={heading}>
              {chapters[chapter]}
            </h1>
          </div>
          <p>
            {project.name}
            <span>
              {project.synthetic ? 'Fictional snapshot' : 'Research retrieved'} ·{' '}
              {formatDate(project.snapshotDate)}
            </span>
          </p>
        </header>
        <div className="presentation-trust">
          <span>
            {project.synthetic
              ? 'Entirely synthetic'
              : 'Public-source research · Not human-verified'}
          </span>
          <p>
            {project.synthetic
              ? 'All claims, sources, dates and analysis are fictional. No research or AI requests run in this mode.'
              : 'Vendor claims, editorial interpretations and proposed actions remain distinct. Citations support inspection, not proof of strategic conclusions.'}
          </p>
        </div>
        <article
          id="presentation-chapter"
          className="presentation-chapter-content"
          aria-labelledby="presentation-chapter-title"
        >
          <PresentationChapters
            project={project}
            chapter={chapter}
            company={company}
            onCompany={(id) => {
              setCompanyId(id);
              if (selection !== null)
                setSelection(project.competitors.find((c) => c.id === id)?.evidenceIds ?? []);
            }}
            opportunityId={opportunityId}
            onOpportunity={(id) => {
              setOpportunityId(id);
              if (selection !== null)
                setSelection(project.opportunities.find((o) => o.id === id)?.evidenceIds ?? []);
            }}
            recommendationId={recommendationId}
            onRecommendation={(id) => {
              setRecommendationId(id);
              if (selection !== null)
                setSelection(project.recommendations.find((r) => r.id === id)?.evidenceIds ?? []);
            }}
            onEvidence={setSelection}
          />
        </article>
        <footer className="presentation-footer">
          <span>Read the evidence. Keep the uncertainty.</span>
          <button onClick={() => setSelection([])}>
            <BookOpen size={16} /> All project sources
          </button>
          <span>
            Inspired by{' '}
            <a
              href="https://github.com/bonus414/ai-competitor-toolkit"
              target="_blank"
              rel="noreferrer"
            >
              ai-competitor-toolkit <ArrowUpRight size={13} />
            </a>{' '}
            · MIT
          </span>
        </footer>
        <div className="presentation-ending">
          <span>
            Chapter {chapter + 1} of {chapters.length} · At your pace
          </span>
          {chapter < chapters.length - 1 ? (
            <button onClick={() => navigate(chapter + 1)}>
              Continue to {chapters[chapter + 1]} <ArrowUpRight size={16} />
            </button>
          ) : (
            <button onClick={onExit}>
              Return to workspace <ArrowUpRight size={16} />
            </button>
          )}
        </div>
      </main>
      <EvidenceViewer project={project} selection={selection} onClose={() => setSelection(null)} />
    </div>
  );
}
