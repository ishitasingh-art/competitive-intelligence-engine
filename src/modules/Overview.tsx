import {
  ArrowRight,
  ChartNoAxesCombined,
  Compass,
  FileCheck2,
  Layers3,
  Lightbulb,
  Target,
  TriangleAlert,
} from 'lucide-react';
import type { DemoProject } from '../lib/models';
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
}: {
  project: DemoProject;
  onEvidence: (ids: string[]) => void;
  navigate: (route: string) => void;
}) {
  const coverage = completeness(project.competitors);
  const competitors = project.competitors.filter((c) => c.role === 'competitor');
  const stats = [
    {
      label: 'Competitors in focus',
      value: competitors.length,
      note: 'Plus Northstar, our product baseline',
      icon: Layers3,
      tone: 'purple',
    },
    {
      label: 'Demo evidence records',
      value: project.evidence.length,
      note: 'Invented excerpts, fully traceable',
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
      <div className="stats-grid">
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
      <Panel className="executive-panel">
        <div className="executive-icon">
          <Compass size={23} />
        </div>
        <div className="executive-copy">
          <div className="inline-heading">
            <h2>The landscape, at a glance</h2>
            <Badge tone="purple">Synthetic interpretation</Badge>
          </div>
          <p>{project.summary}</p>
          <Sources ids={['NS-01', 'CW-01', 'MD-01', 'OL-01']} onOpen={onEvidence} />
        </div>
      </Panel>
      <SectionTitle
        eyebrow="YOUR COMPETITIVE LANDSCAPE"
        title="Three approaches. One clearer perspective."
        action={<TextLink onClick={() => navigate('benchmarking')}>Compare platforms</TextLink>}
      >
        A fictional commerce landscape, viewed through a product marketing lens.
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
                  <span>ILLUSTRATIVE ENTRY PRICE</span>
                  <p>{c.claims.find((claim) => claim.label === 'Starting price')?.value}</p>
                </div>
              </div>
              <div className="completion-label">
                <span>Evidence coverage</span>
                <strong>{progress.percent}%</strong>
              </div>
              <Progress value={progress.percent} label={`${c.name} demo evidence coverage`} />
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
            title="Where to pay attention"
            action={
              <span className="small-icon icon-amber">
                <TriangleAlert size={17} />
              </span>
            }
          />
          <div className="insight-item">
            <span className="insight-dot dot-amber" />
            <div>
              <h3>Enterprise depth is a real evaluation question</h3>
              <p>
                Meridian’s demo includes quote approvals. Northstar’s support is unknown—confirm fit
                before promising parity.
              </p>
              <Sources ids={['MD-01', 'NS-01']} onOpen={onEvidence} />
            </div>
          </div>
          <div className="insight-item">
            <span className="insight-dot dot-rose" />
            <div>
              <h3>Headline prices hide different cost structures</h3>
              <p>
                Annual billing, apps, usage, and implementation make entry prices unsuitable as a
                total-cost ranking.
              </p>
              <Sources ids={['NS-02', 'CW-02', 'MD-02', 'OL-02']} onOpen={onEvidence} />
            </div>
          </div>
        </Panel>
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
            <h3>Own the practical middle ground.</h3>
            <p>
              Test whether growing distributors value flexible B2B commerce without a fully custom
              build.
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
      <Panel className="research-strip">
        <div>
          <FileCheck2 size={20} />
          <div>
            <h3>A useful picture. With visible gaps.</h3>
            <p>
              {coverage.unknown} unknown fields · {coverage.conflicting} conflicting field ·
              Fictional snapshot {formatDate(project.snapshotDate)}
            </p>
          </div>
        </div>
        <TextLink onClick={() => onEvidence([])}>Inspect evidence library</TextLink>
      </Panel>
    </>
  );
}
