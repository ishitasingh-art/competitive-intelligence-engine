import {
  ArrowRight,
  ChartNoAxesCombined,
  Compass,
  FileCheck2,
  Layers3,
  Lightbulb,
  Target,
} from 'lucide-react';
import IntelligenceBriefing from '../components/briefing/IntelligenceBriefing';
import type { Project } from '../lib/models';
import { completeness, formatDate } from '../lib/analysis';
import {
  Badge,
  CompanyMark,
  Panel,
  Progress,
  SectionTitle,
  Sources,
  TextLink,
} from '../components/ui';

export default function Overview({
  project,
  onEvidence,
  navigate,
  onFindingChange,
}: {
  project: Project;
  onEvidence: (ids: string[]) => void;
  navigate: (route: string) => void;
  onFindingChange: (ids: string[]) => void;
}) {
  const coverage = completeness(project.competitors);
  const competitors = project.competitors.filter((c) => c.role === 'competitor');
  const stats = [
    {
      label: 'Competitors in focus',
      value: competitors.length,
      note: `Plus ${project.competitors.find((c) => c.role === 'baseline')!.name}, our baseline`,
      icon: Layers3,
      tone: 'purple',
    },
    {
      label: project.synthetic ? 'Demo evidence records' : 'Public-source records',
      value: project.evidence.length,
      note: project.synthetic
        ? 'Invented excerpts, fully traceable'
        : 'Vendor materials · Not human-verified',
      icon: FileCheck2,
      tone: 'teal',
    },
    {
      label: 'Research completeness',
      value: `${coverage.percent}%`,
      note: `${coverage.supported} of ${coverage.total} benchmark fields supported`,
      icon: ChartNoAxesCombined,
      tone: 'amber',
    },
    {
      label: 'Opportunity hypotheses',
      value: project.opportunities.length,
      note: 'For validation, not proven demand',
      icon: Lightbulb,
      tone: 'rose',
    },
  ];
  return (
    <>
      <IntelligenceBriefing
        project={project}
        onEvidence={onEvidence}
        onFindingChange={onFindingChange}
      />
      <div className="stats-grid briefing-stats">
        {stats.map((stat) => (
          <div className="stat-card" key={stat.label}>
            <div className="stat-top">
              <span>{stat.label}</span>
              <span className={`stat-icon icon-${stat.tone}`}>
                <stat.icon size={18} />
              </span>
            </div>
            <strong>{stat.value}</strong>
            <p>{stat.note}</p>
          </div>
        ))}
      </div>
      <details className="briefing-summary">
        <summary>
          <h2>The landscape, at a glance</h2>
          <span>
            Read the full context <ArrowRight size={16} />
          </span>
        </summary>
        <div className="executive-panel">
          <div className="executive-icon">
            <Compass size={23} />
          </div>
          <div className="executive-copy">
            <div className="inline-heading">
              <Badge tone="purple">
                {project.synthetic ? 'Synthetic interpretation' : 'Strategic interpretation'}
              </Badge>
            </div>
            <p>{project.summary}</p>
            <Sources
              ids={project.summaryEvidenceIds || ['NS-01', 'CW-01', 'MD-01', 'OL-01']}
              onOpen={onEvidence}
            />
          </div>
        </div>
      </details>
      <SectionTitle
        eyebrow="YOUR COMPETITIVE LANDSCAPE"
        title="Three approaches. One clearer perspective."
        action={<TextLink onClick={() => navigate('benchmarking')}>Compare platforms</TextLink>}
      >
        {project.synthetic
          ? 'A fictional commerce landscape, viewed through a product marketing lens.'
          : 'Public vendor positioning and documented workflows; no independent product ranking.'}
      </SectionTitle>
      <div className="competitor-grid">
        {competitors.map((c) => {
          const progress = completeness([c]);
          return (
            <Panel className="competitor-card" key={c.id}>
              <div className="card-company">
                <CompanyMark company={c} />
                <Badge>{c.archetype.replace('The ', '')}</Badge>
              </div>
              <h3>{c.name}</h3>
              <p className="company-description">{c.description}</p>
              <div className="card-facts">
                <div>
                  <span>PRIMARY AUDIENCE</span>
                  <p>{c.claims.find((claim) => claim.label === 'Primary ICP')?.value}</p>
                </div>
                <div>
                  <span>
                    {project.synthetic
                      ? 'ILLUSTRATIVE ENTRY PRICE'
                      : 'PUBLIC COMMERCIAL INFORMATION'}
                  </span>
                  <p>{c.claims.find((claim) => claim.label === 'Starting price')?.value}</p>
                </div>
              </div>
              <div className="completion-label">
                <span>Evidence coverage</span>
                <strong>{progress.percent}%</strong>
              </div>
              <Progress
                value={progress.percent}
                label={`${c.name} ${project.synthetic ? 'demo ' : ''}evidence coverage`}
              />
              <div className="card-footer">
                <Sources ids={c.evidenceIds} onOpen={onEvidence} />
                <button
                  className="icon-button"
                  aria-label={`Open ${c.name} battlecard`}
                  onClick={() => navigate(`battlecards?competitor=${c.id}`)}
                >
                  <ArrowRight size={17} />
                </button>
              </div>
            </Panel>
          );
        })}
      </div>
      <div className="insight-grid">
        <Panel>
          <SectionTitle
            title="Where to explore next"
            action={
              <span className="small-icon icon-purple">
                <Target size={17} />
              </span>
            }
          />
          <div className="opportunity-highlight">
            <Badge tone="purple">Positioning hypothesis</Badge>
            <h3>
              {project.synthetic
                ? 'Own the practical middle ground.'
                : project.opportunities[0].title}
            </h3>
            <p>
              {project.synthetic
                ? 'Test whether growing distributors value flexible B2B commerce without a fully custom build.'
                : project.opportunities[0].description}
            </p>
            <div className="mini-note">
              <Lightbulb size={15} /> Buyer interviews needed to establish demand.
            </div>
            <TextLink onClick={() => navigate('opportunities')}>
              Explore opportunity intelligence
            </TextLink>
          </div>
        </Panel>
      </div>
      {!project.synthetic && (
        <Panel>
          <SectionTitle title="Research boundaries" />
          <ul className="content-list">
            {project.researchLimitations?.map((limit) => (
              <li key={limit}>{limit}</li>
            ))}
          </ul>
        </Panel>
      )}
      <Panel className="research-strip">
        <div>
          <FileCheck2 size={20} />
          <div>
            <h3>A useful picture. With visible gaps.</h3>
            <p>
              {coverage.unknown} unknown fields · {coverage.conflicting} conflicting field ·
              {project.synthetic ? 'Fictional snapshot' : 'Retrieved'}{' '}
              {formatDate(project.snapshotDate)}
            </p>
          </div>
        </div>
        <TextLink onClick={() => onEvidence([])}>Inspect evidence library</TextLink>
      </Panel>
    </>
  );
}
