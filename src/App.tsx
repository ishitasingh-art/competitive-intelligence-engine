import ReadingFrame from './components/strategy/ReadingFrame';
import PresentationBoundary from './components/presentation/PresentationBoundary';
import { PUBLIC_PORTFOLIO } from './lib/deployment';
import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import {
  ArrowDownToLine,
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
  ChartNoAxesCombined,
  ChevronRight,
  CircleHelp,
  Compass,
  Crosshair,
  FlaskConical,
  FolderOpen,
  LayoutDashboard,
  Menu,
  Presentation,
  MessageSquareText,
  Search,
  ShieldCheck,
  Sparkles,
  Swords,
  X,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { SyntheticContext } from './lib/project-context';
import type { Project } from './lib/models';
import { completeness, demoReport, formatDate } from './lib/analysis';
import { Badge, Progress, SyntheticLabel } from './components/ui';
import EvidenceViewer from './components/EvidenceViewer';
import TrustGuide from './components/TrustGuide';
import Overview from './modules/Overview';
import Benchmarking from './modules/Benchmarking';
import Positioning from './modules/Positioning';
import Opportunities from './modules/Opportunities';
import Battlecards from './modules/Battlecards';
import Recommendations from './modules/Recommendations';
import AIWorkspace from './modules/AIWorkspace';

const PresentationMode = lazy(() => import('./components/presentation/PresentationMode'));

type PresentationContext = {
  project: 'demo' | 'research';
  focus: HTMLElement | null;
  scrollY: number;
};
type ModuleConfig = {
  id: string;
  title: string;
  icon: LucideIcon;
  subtitle: string;
  eyebrow: string;
};
const modules: ModuleConfig[] = [
  {
    id: 'ai-workspace',
    title: 'AI Research Workspace',
    icon: Sparkles,
    eyebrow: 'EVIDENCE INTO STRUCTURED ANALYSIS',
    subtitle: 'Supply evidence. Choose a mode. Keep reasoning and unknowns visible.',
  },
  {
    id: 'overview',
    title: 'Market Overview',
    icon: LayoutDashboard,
    eyebrow: 'THE BIG PICTURE',
    subtitle: 'Understand the landscape. Find your next strategic move.',
  },
  {
    id: 'benchmarking',
    title: 'Competitor Benchmarking',
    icon: ChartNoAxesCombined,
    eyebrow: 'SIDE BY SIDE',
    subtitle: 'Compare what matters, with the evidence and gaps in view.',
  },
  {
    id: 'positioning',
    title: 'Positioning & Messaging',
    icon: MessageSquareText,
    eyebrow: 'FIND YOUR DISTINCTIVE VOICE',
    subtitle: 'See the stories competitors tell—and the space worth testing.',
  },
  {
    id: 'opportunities',
    title: 'Opportunity Intelligence',
    icon: Crosshair,
    eyebrow: 'FROM SIGNALS TO HYPOTHESES',
    subtitle: 'Explore potential gaps, challenge assumptions, and plan validation.',
  },
  {
    id: 'battlecards',
    title: 'Sales Battlecards',
    icon: Swords,
    eyebrow: 'CONFIDENT CONVERSATIONS',
    subtitle: 'Understand the trade-offs. Ask better questions. Position responsibly.',
  },
  {
    id: 'recommendations',
    title: 'GTM Recommendations',
    icon: Compass,
    eyebrow: 'INTELLIGENCE INTO ACTION',
    subtitle: 'A practical plan for messaging, campaigns, content, and sales enablement.',
  },
];
function readRoute() {
  return window.location.hash.slice(1).replace(/^\//, '') || 'overview';
}

export default function App() {
  const [projects, setProjects] = useState<{ demo: Project; research: Project } | null>(null);
  const [loadError, setLoadError] = useState(false);
  const [route, setRoute] = useState(readRoute);
  const [workspace, setWorkspace] = useState('demo');
  const project = projects ? (workspace === 'research' ? projects.research : projects.demo) : null;
  const synthetic = workspace !== 'research';
  const [mobileOpen, setMobileOpen] = useState(false);
  const [evidenceSelection, setEvidenceSelection] = useState<string[] | null>(null);
  const [guideOpen, setGuideOpen] = useState(false);
  const [guideReturn, setGuideReturn] = useState<HTMLElement | null>(null);
  const [presentation, setPresentation] = useState<PresentationContext | null>(null);
  const [toast, setToast] = useState('');
  const main = useRef<HTMLElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const navigation = useRef<HTMLElement>(null);
  const [routeName, query = ''] = route.split('?');
  const isAI = routeName === 'ai-workspace';
  const current = modules.find((m) => m.id === routeName);
  useEffect(() => {
    let active = true;
    Promise.all([import('./data/demo'), import('./data/commerce')])
      .then(([{ demoProject }, { commerceProject }]) => {
        if (active) setProjects({ demo: demoProject, research: commerceProject });
      })
      .catch(() => {
        if (active) setLoadError(true);
      });
    return () => {
      active = false;
    };
  }, []);
  useEffect(() => {
    const handler = () => {
      setRoute(readRoute());
      setPresentation(null);
      setEvidenceSelection(null);
      window.requestAnimationFrame(() => {
        main.current?.focus({ preventScroll: true });
        window.scrollTo(0, 0);
      });
    };
    window.addEventListener('hashchange', handler);
    return () => window.removeEventListener('hashchange', handler);
  }, []);
  useEffect(() => {
    document.title = `${presentation ? 'Intelligence Presentation' : current?.title || 'Page not found'} · MarketLens AI`;
  }, [current, presentation]);
  useEffect(() => {
    if (!toast) return;
    const timeout = window.setTimeout(() => setToast(''), 5000);
    return () => window.clearTimeout(timeout);
  }, [toast]);
  useEffect(() => {
    if (!mobileOpen) return;
    const media = window.matchMedia('(max-width: 1099px)');
    if (!media.matches) {
      const resizeFrame = window.requestAnimationFrame(() => setMobileOpen(false));
      return () => window.cancelAnimationFrame(resizeFrame);
    }
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const focusFrame = window.requestAnimationFrame(() => {
      const currentLink = navigation.current?.querySelector<HTMLElement>(
        '.module-nav a[aria-current]',
      );
      currentLink?.focus({ preventScroll: true });
      currentLink?.scrollIntoView({ block: 'nearest' });
    });
    const resize = () => {
      if (!media.matches) setMobileOpen(false);
    };
    const keyboard = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setMobileOpen(false);
        window.requestAnimationFrame(() => menuButton.current?.focus({ preventScroll: true }));
      }
      if (event.key !== 'Tab') return;
      const controls = Array.from(
        navigation.current?.querySelectorAll<HTMLElement>('a[href], button:not([disabled])') ?? [],
      ).filter((element) => element.getClientRects().length > 0);
      const first = controls[0],
        last = controls[controls.length - 1];
      if (!first || !last) return;
      const outside = !navigation.current?.contains(document.activeElement);
      if (
        outside ||
        (event.shiftKey && document.activeElement === first) ||
        (!event.shiftKey && document.activeElement === last)
      ) {
        event.preventDefault();
        (event.shiftKey ? last : first).focus();
      }
    };
    media.addEventListener('change', resize);
    window.addEventListener('keydown', keyboard);
    return () => {
      window.cancelAnimationFrame(focusFrame);
      media.removeEventListener('change', resize);
      window.removeEventListener('keydown', keyboard);
      document.body.style.overflow = overflow;
    };
  }, [mobileOpen]);
  function exitPresentation() {
    const context = presentation;
    setPresentation(null);
    window.requestAnimationFrame(() => {
      window.scrollTo(0, context?.scrollY ?? 0);
      if (context?.focus?.isConnected) context.focus.focus({ preventScroll: true });
      else main.current?.focus({ preventScroll: true });
    });
  }
  function navigate(next: string) {
    window.location.hash = `/${next}`;
    setMobileOpen(false);
  }
  function loadDemo() {
    setWorkspace('demo');
    navigate('overview');
  }
  function exportReport() {
    if (!project) return;
    const url = URL.createObjectURL(
      new Blob([demoReport(project)], { type: 'text/markdown;charset=utf-8' }),
    );
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = project.synthetic
      ? 'marketlens-synthetic-demo-report.md'
      : 'marketlens-commerce-case-study.md';
    document.body.append(anchor);
    anchor.click();
    anchor.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    setToast(
      project.synthetic
        ? 'Synthetic demo report downloaded. All six modules and evidence references are included.'
        : 'Researched case study downloaded. Vendor claims, limitations and source register are included.',
    );
  }
  const coverage = project ? completeness(project.competitors) : null;
  return (
    <SyntheticContext.Provider value={synthetic}>
      <div className="app-shell" hidden={presentation !== null} inert={presentation !== null}>
        <a
          className="skip-link"
          inert={mobileOpen}
          href="#main-content"
          onClick={(event) => {
            event.preventDefault();
            main.current?.focus();
          }}
        >
          Skip to content
        </a>
        <aside
          ref={navigation}
          id="workspace-navigation"
          role={mobileOpen ? 'dialog' : undefined}
          aria-modal={mobileOpen ? true : undefined}
          className={`sidebar ${mobileOpen ? 'sidebar-open' : ''}`}
          aria-label="Workspace navigation"
        >
          {mobileOpen && (
            <button
              className="sidebar-dismiss button button-secondary"
              aria-label="Close workspace navigation"
              onClick={() => {
                setMobileOpen(false);
                window.requestAnimationFrame(() =>
                  menuButton.current?.focus({ preventScroll: true }),
                );
              }}
            >
              <X size={16} /> Close navigation
            </button>
          )}
          <a
            className="brand"
            href="#/overview"
            onClick={() => setMobileOpen(false)}
            aria-label="MarketLens AI home"
          >
            <span className="brand-symbol">
              <Search size={21} strokeWidth={2.5} />
              <span />
            </span>
            <span>
              MarketLens<span className="brand-ai">AI</span>
            </span>
          </a>
          <div className="sidebar-label">YOUR WORKSPACE</div>
          <div className="workspace-card">
            <span className="workspace-icon">{isAI ? 'AI' : synthetic ? 'N' : 'SF'}</span>
            <div>
              <strong>
                {isAI
                  ? 'AI Research Workspace'
                  : workspace === 'demo'
                    ? 'Northstar Commerce'
                    : workspace === 'research'
                      ? 'Salesforce · B2B commerce'
                      : 'New workspace'}
              </strong>
              <span>
                {isAI
                  ? PUBLIC_PORTFOLIO
                    ? 'Free local simulation'
                    : 'Simulation or configured AI'
                  : workspace === 'demo'
                    ? 'Synthetic demo'
                    : workspace === 'research'
                      ? 'Public-source case study'
                      : 'Empty workspace'}
              </span>
            </div>
          </div>
          <div className="sidebar-label nav-label">INTELLIGENCE</div>
          <nav className="module-nav">
            {modules.map((m) => (
              <a
                href={`#/${m.id}`}
                key={m.id}
                aria-current={routeName === m.id ? 'page' : undefined}
                onClick={() => setMobileOpen(false)}
              >
                <m.icon size={18} strokeWidth={1.8} />
                <span>{m.title}</span>
                {routeName === m.id && <span className="active-dot" />}
              </a>
            ))}
          </nav>
          <div className="sidebar-bottom">
            <div className="demo-card">
              <span className="demo-card-icon">
                <FlaskConical size={18} />
              </span>
              <strong>A workspace you can explore.</strong>
              <p>
                {isAI
                  ? 'Your supplied evidence. Traceable analysis. No automatic source collection.'
                  : synthetic
                    ? 'Fictional companies. Real strategic thinking. No API key required.'
                    : 'Curated public evidence. Strategic hypotheses. No live collection or API key.'}
              </p>
              <Badge tone="purple">
                <span className="status-dot" />{' '}
                {isAI ? 'Evidence analysis' : synthetic ? 'Demo mode' : 'Static research snapshot'}
              </Badge>
            </div>
            <button
              className="sidebar-help"
              onClick={(event) => {
                setGuideReturn(
                  window.matchMedia('(max-width: 1099px)').matches
                    ? menuButton.current
                    : event.currentTarget,
                );
                setMobileOpen(false);
                setGuideOpen(true);
              }}
            >
              <CircleHelp size={17} /> Methodology & trust
              <ArrowUpRight size={14} />
            </button>
            <div className="profile">
              <span className="avatar">PM</span>
              <div>
                <strong>Portfolio workspace</strong>
                <span>Built for product marketers</span>
              </div>
            </div>
          </div>
        </aside>
        {mobileOpen && (
          <button
            className="sidebar-backdrop"
            aria-label="Close navigation"
            tabIndex={-1}
            onClick={() => {
              setMobileOpen(false);
              menuButton.current?.focus();
            }}
          />
        )}
        <div
          inert={mobileOpen}
          className={`app-body${evidenceSelection !== null && !isAI ? ' evidence-open' : ''}`}
        >
          <header className="topbar">
            <div className="breadcrumb">
              <button
                ref={menuButton}
                className="icon-button menu-toggle"
                onClick={() => setMobileOpen(!mobileOpen)}
                aria-label={mobileOpen ? 'Close navigation' : 'Open navigation'}
                aria-expanded={mobileOpen}
                aria-controls="workspace-navigation"
              >
                {mobileOpen ? <X size={21} /> : <Menu size={21} />}
              </button>
              <span className="breadcrumb-root">Workspace</span>
              <ChevronRight size={14} />
              <label className="project-selector">
                <span className="sr-only">Select project</span>
                <select
                  value={isAI ? 'ai' : workspace}
                  onChange={(event) => {
                    if (event.target.value === 'ai') navigate('ai-workspace');
                    else {
                      setWorkspace(event.target.value);
                      if (isAI) navigate('overview');
                    }
                    setEvidenceSelection(null);
                    setMobileOpen(false);
                  }}
                >
                  {[
                    ['ai', 'AI Research Workspace · Evidence analysis'],
                    ['demo', 'Commerce platform landscape'],
                    ['empty', 'New workspace · empty'],
                    ['research', 'B2B commerce · Public-source case study'],
                  ].map(([id, label]) => (
                    <option key={id} value={id}>
                      {label}
                    </option>
                  ))}
                </select>
              </label>
            </div>
            <div className="topbar-actions">
              <Badge tone="purple">
                <span className="status-dot" />{' '}
                {isAI
                  ? 'Research workspace'
                  : synthetic
                    ? 'Demo workspace'
                    : 'Researched workspace'}
              </Badge>
              <span className="topbar-divider" />
              <span className="avatar small-avatar" title="Portfolio workspace">
                PM
              </span>
            </div>
          </header>
          <main
            id="main-content"
            ref={main}
            tabIndex={-1}
            className={
              routeName === 'overview'
                ? 'briefing-page'
                : ['opportunities', 'recommendations'].includes(routeName)
                  ? 'strategy-page'
                  : undefined
            }
          >
            <div className="page-heading">
              <div>
                <span className="eyebrow">{current?.eyebrow || 'WORKSPACE'}</span>
                <h1>{current?.title || 'Page not found'}</h1>
                <p>{current?.subtitle || 'This module does not exist in the demo workspace.'}</p>
              </div>
              <div className="page-actions" style={isAI ? { display: 'none' } : undefined}>
                <button
                  className="button button-secondary"
                  onClick={() => setEvidenceSelection([])}
                  disabled={!project || workspace === 'empty'}
                >
                  <BookOpen size={16} />
                  <span>Evidence library</span>
                </button>
                <button
                  className="button button-primary"
                  onClick={exportReport}
                  disabled={!project || workspace === 'empty'}
                >
                  <ArrowDownToLine size={16} />
                  <span>{synthetic ? 'Export demo' : 'Export case study'}</span>
                </button>
                <button
                  className="button button-secondary presentation-entry"
                  disabled={!project || workspace === 'empty' || !current}
                  onClick={(event) =>
                    setPresentation({
                      project: workspace === 'research' ? 'research' : 'demo',
                      focus: event.currentTarget,
                      scrollY: window.scrollY,
                    })
                  }
                >
                  <Presentation size={16} />
                  <span>Present intelligence</span>
                </button>
              </div>
            </div>
            <div className="demo-banner">
              <span className="demo-banner-icon">
                <FlaskConical size={18} />
              </span>
              <p>
                <strong>
                  {isAI
                    ? 'Evidence analysis · No automatic verification'
                    : synthetic
                      ? 'Synthetic demonstration'
                      : 'Public-source research · Independent portfolio case study'}
                </strong>
                <span>
                  {' '}
                  {isAI
                    ? PUBLIC_PORTFOLIO
                      ? 'Free local simulation only. Live AI is unavailable. Supplied evidence and generated interpretations remain unverified.'
                      : 'Choose free simulation or an explicitly configured AI backend below. Supplied evidence and generated interpretations remain unverified.'
                    : synthetic
                      ? 'All companies, claims, sources, dates, and analysis are fictional. Live research is disabled.'
                      : 'Vendor-described capabilities, not independent validation. Strategy is interpretation; no human verification or vendor endorsement. Live collection is disabled.'}
                </span>
              </p>
              <button
                onClick={(event) => {
                  setGuideReturn(event.currentTarget);
                  setGuideOpen(true);
                }}
              >
                {isAI
                  ? 'Analysis & trust'
                  : synthetic
                    ? 'How to read this demo'
                    : 'Methodology & trust'}
                <ArrowUpRight size={14} />
              </button>
            </div>
            <AIWorkspace active={isAI} />
            {!isAI &&
              (loadError ? (
                <section className="state-panel" role="alert">
                  <ShieldCheck size={32} />
                  <h2>We couldn’t load the demo</h2>
                  <p>
                    The dataset or application asset could not be loaded. No live requests will be
                    made.
                  </p>
                  <button
                    className="button button-primary"
                    onClick={() => window.location.reload()}
                  >
                    Retry loading demo
                  </button>
                </section>
              ) : !project ? (
                <div className="loading-state" role="status">
                  <span className="loading-spinner" />
                  <h2>Preparing your demo workspace…</h2>
                  <p>Loading local synthetic data. No external services are needed.</p>
                  <div className="skeleton-grid">
                    {[1, 2, 3, 4].map((i) => (
                      <span key={i} />
                    ))}
                  </div>
                </div>
              ) : workspace === 'empty' ? (
                <section className="state-panel">
                  <FolderOpen size={35} />
                  <Badge tone="purple">No research performed</Badge>
                  <h2>A clear workspace. A fresh perspective.</h2>
                  <p>
                    Create a project and add your own evidence in AI Research Workspace, or explore
                    the synthetic demo and public-source commerce case study.
                  </p>
                  <button
                    className="button button-primary"
                    onClick={() => navigate('ai-workspace')}
                  >
                    Open AI Research Workspace
                  </button>
                  <button className="button button-secondary" onClick={loadDemo}>
                    Explore synthetic demo
                    <ArrowUpRight size={16} />
                  </button>
                  <span className="muted">Live collection and AI services are not connected.</span>
                </section>
              ) : !current ? (
                <section className="state-panel">
                  <Compass size={32} />
                  <h2>This module isn’t here</h2>
                  <p>Use the workspace navigation to explore the six demo modules.</p>
                  <button className="button button-primary" onClick={() => navigate('overview')}>
                    <ArrowLeft size={16} /> Back to Market Overview
                  </button>
                </section>
              ) : (
                <>
                  <div className="research-meta">
                    <div>
                      <span className="subtle-dot" />
                      <span>
                        {project.synthetic ? 'Demo snapshot' : 'Research retrieved'}:{' '}
                        {formatDate(project.snapshotDate)}
                      </span>
                      <span className="meta-divider">/</span>
                      <span>{project.competitors.length - 1} competitors + our baseline</span>
                    </div>
                    <div>
                      <span>{coverage?.percent}% benchmark coverage</span>
                      <Progress
                        value={coverage?.percent || 0}
                        label={
                          project.synthetic
                            ? 'Overall synthetic benchmark coverage'
                            : 'Researched benchmark coverage'
                        }
                      />
                    </div>
                  </div>
                  {routeName === 'overview' && (
                    <Overview
                      project={project}
                      onEvidence={setEvidenceSelection}
                      navigate={navigate}
                      onFindingChange={(ids) => {
                        if (evidenceSelection !== null) setEvidenceSelection(ids);
                      }}
                    />
                  )}
                  {routeName === 'benchmarking' && (
                    <Benchmarking project={project} onEvidence={setEvidenceSelection} />
                  )}
                  {routeName === 'positioning' && (
                    <Positioning
                      key={project.id}
                      project={project}
                      onEvidence={setEvidenceSelection}
                      onCompanyChange={(ids) => {
                        if (evidenceSelection !== null) setEvidenceSelection(ids);
                      }}
                    />
                  )}
                  {routeName === 'opportunities' && (
                    <ReadingFrame key={`${project.id}-${routeName}`} title="Opportunity Stories">
                      <Opportunities
                        project={project}
                        onEvidence={setEvidenceSelection}
                        onSelectionChange={(ids) => {
                          if (evidenceSelection !== null) setEvidenceSelection(ids);
                        }}
                      />
                    </ReadingFrame>
                  )}
                  {routeName === 'battlecards' && (
                    <Battlecards
                      key={`${project.id}-${route}`}
                      project={project}
                      onEvidence={setEvidenceSelection}
                      initialCompetitor={new URLSearchParams(query).get('competitor') || undefined}
                      onSelectionChange={(ids) => {
                        if (evidenceSelection !== null) setEvidenceSelection(ids);
                      }}
                    />
                  )}
                  {routeName === 'recommendations' && (
                    <ReadingFrame key={`${project.id}-${routeName}`} title="GTM Action Studio">
                      <Recommendations
                        project={project}
                        onEvidence={setEvidenceSelection}
                        onSelectionChange={(ids) => {
                          if (evidenceSelection !== null) setEvidenceSelection(ids);
                        }}
                      />
                    </ReadingFrame>
                  )}
                </>
              ))}
            <footer className="page-footer">
              <div>
                <span className="footer-brand">
                  <Sparkles size={13} /> MarketLens AI
                </span>
                <span>From competitive intelligence to actionable GTM strategy.</span>
              </div>
              {isAI ? (
                <Badge>User-provided evidence · Unverified</Badge>
              ) : synthetic ? (
                <SyntheticLabel compact />
              ) : (
                <Badge>Public-source research · Not human-verified</Badge>
              )}
              <span className="upstream-credit">
                Inspired by{' '}
                <a
                  href="https://github.com/bonus414/ai-competitor-toolkit"
                  target="_blank"
                  rel="noreferrer"
                >
                  ai-competitor-toolkit
                </a>{' '}
                · MIT
              </span>
            </footer>
          </main>
        </div>
        {project && (
          <EvidenceViewer
            key={project.id}
            project={project}
            suspended={presentation !== null}
            selection={evidenceSelection}
            onClose={() => setEvidenceSelection(null)}
          />
        )}
        <TrustGuide
          simulation={isAI}
          open={guideOpen}
          returnFocusTo={guideReturn}
          onClose={() => setGuideOpen(false)}
        />
        {toast && (
          <div className="toast" role="status">
            <FileCheckIcon />
            {toast}
            <button
              className="icon-button"
              onClick={() => setToast('')}
              aria-label="Dismiss download notification"
            >
              <X size={17} />
            </button>
          </div>
        )}
      </div>
      {presentation && projects && (
        <PresentationBoundary onExit={exitPresentation}>
          <Suspense
            fallback={
              <main className="presentation-loading" aria-label="Loading presentation">
                <p role="status">Preparing your briefing… Local research only.</p>
                <button className="button button-secondary" onClick={exitPresentation}>
                  Exit presentation
                </button>
              </main>
            }
          >
            <PresentationMode
              projects={projects}
              initialProject={presentation.project}
              onExit={exitPresentation}
            />
          </Suspense>
        </PresentationBoundary>
      )}
    </SyntheticContext.Provider>
  );
}
function FileCheckIcon() {
  return <ShieldCheck size={20} />;
}
