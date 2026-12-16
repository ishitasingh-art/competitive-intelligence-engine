import { Crosshair, List } from 'lucide-react';
import type { Competitor, Project } from '../../lib/models';
import { Badge, CompanyMark } from '../ui';

export default function CompetitiveLandscape({
  project,
  selected,
  onSelect,
  idPrefix = '',
}: {
  project: Project;
  selected: Competitor;
  onSelect: (id: string) => void;
  idPrefix?: string;
}) {
  return (
    <section className="competitive-landscape" aria-labelledby={`${idPrefix}landscape-title`}>
      <div className="lab-heading">
        <span className="eyebrow">
          <Crosshair size={15} /> Explore the landscape
        </span>
        <Badge tone="purple">
          {project.synthetic ? 'Synthetic interpretation' : 'Editorial interpretation'}
        </Badge>
      </div>
      <h2 id={`${idPrefix}landscape-title`}>The space between the stories</h2>
      <p id={`${idPrefix}landscape-method`} className="landscape-guidance">
        Select a company to examine its messaging. Placement is illustrative and subjective, not a
        measured capability score or market ranking.
      </p>
      <div className="landscape-visual">
        <p className="landscape-y-label">More implementation flexibility ↑</p>
        <div
          className="landscape-plot"
          role="group"
          aria-label="Competitive landscape plot"
          aria-describedby={`${idPrefix}landscape-method`}
        >
          <span className="landscape-cross" aria-hidden="true" />
          <span className="landscape-corner corner-nw" aria-hidden="true">
            Engineering-led
          </span>
          <span className="landscape-corner corner-ne" aria-hidden="true">
            Flexible self-service
          </span>
          <span className="landscape-corner corner-sw" aria-hidden="true">
            Guided operations
          </span>
          <span className="landscape-corner corner-se" aria-hidden="true">
            Packaged launch
          </span>
          {project.competitors.map((company) => (
            <button
              key={company.id}
              className="landscape-point"
              style={{
                left: `${company.positioning.selfServe}%`,
                bottom: `${company.positioning.flexibility}%`,
              }}
              aria-label={`Select ${company.name} on landscape`}
              aria-pressed={company.id === selected.id}
              aria-controls={`${idPrefix}messaging-dna ${idPrefix}selected-positioning`}
              onClick={() => onSelect(company.id)}
              title={company.name}
            >
              <span aria-hidden="true">{company.initials}</span>
            </button>
          ))}
        </div>
        <div className="landscape-x-label">
          <span>Guided / engineering-led</span>
          <span>Self-service →</span>
        </div>
      </div>
      <div className="landscape-list-heading">
        <List size={16} />
        <span>Choose a company · List alternative</span>
      </div>
      <div className="landscape-company-list" role="group" aria-label="Competitor list alternative">
        {project.competitors.map((company) => (
          <button
            key={company.id}
            aria-label={company.name}
            aria-pressed={company.id === selected.id}
            aria-controls={`${idPrefix}messaging-dna ${idPrefix}selected-positioning`}
            onClick={() => onSelect(company.id)}
          >
            <CompanyMark company={company} small />
            <span>
              {company.name}
              <small>{company.role === 'baseline' ? 'Our baseline' : 'Competitor'}</small>
            </span>
            <span className="selection-mark" aria-hidden="true" />
          </button>
        ))}
      </div>
      <p className="landscape-list-note">
        The list and Messaging DNA contain the same company selection without relying on the map.
        Theme order and map distance do not indicate competitive strength.
      </p>
    </section>
  );
}
