import type { DemoProject } from '../lib/models';
import { Badge, CompanyMark, Panel, SectionTitle, Sources } from '../components/ui';

export default function Positioning({
  project,
  onEvidence,
}: {
  project: DemoProject;
  onEvidence: (ids: string[]) => void;
}) {
  return (
    <>
      <div className="positioning-layout">
        <Panel className="matrix-panel">
          <SectionTitle eyebrow="POSITIONING MAP" title="The space between the stories">
            <Badge tone="purple">Synthetic interpretation</Badge>
          </SectionTitle>
          <p className="muted">
            Illustrative editorial placement. Coordinates are subjective, not measured scores.
          </p>
          <div
            className="position-map"
            role="img"
            aria-label="Illustrative map: Cartwise favors packaged self-service, Openlane favors flexibility, Meridian favors complex operations, Northstar sits between approaches."
          >
            <span className="quadrant q-top-left">ENGINEERING-LED</span>
            <span className="quadrant q-top-right">FLEXIBLE SELF-SERVICE</span>
            <span className="quadrant q-bottom-left">GUIDED OPERATIONS</span>
            <span className="quadrant q-bottom-right">PACKAGED LAUNCH</span>
            <div className="map-axis horizontal" />
            <div className="map-axis vertical" />
            {project.competitors.map((c) => (
              <span
                key={c.id}
                className={`map-dot map-${c.color}`}
                style={{
                  left: `${c.positioning.selfServe}%`,
                  bottom: `${c.positioning.flexibility}%`,
                }}
              >
                <CompanyMark company={c} small />
                <span>{c.name.replace(' Commerce', '').replace(' Cloud', '')}</span>
              </span>
            ))}
          </div>
          <div className="axis-caption">
            <span>Guided / engineering-led</span>
            <span>Self-service →</span>
          </div>
          <p className="map-y-label">
            Vertical axis: more implementation flexibility toward the top
          </p>
          <Sources ids={['NS-01', 'CW-01', 'MD-01', 'OL-01']} onOpen={onEvidence} />
        </Panel>
        <Panel className="narrative-panel">
          <SectionTitle eyebrow="MESSAGING OPPORTUNITY" title="Make the audience unmistakable." />
          <p>
            The demo competitors emphasize launch, scale, or developer control. Northstar can test a
            more specific story around growing distributors and practical B2B workflows.
          </p>
          <blockquote>“B2B commerce, without the complexity.”</blockquote>
          <Badge tone="purple">Strategic recommendation · synthetic</Badge>
          <h3>What still needs proof</h3>
          <p>
            Ease of implementation, customer outcomes, and the operational value of the combined
            editor/API model.
          </p>
          <Sources ids={['NS-03', 'CW-03', 'MD-03', 'OL-03']} onOpen={onEvidence} />
        </Panel>
      </div>
      <SectionTitle title="How each platform tells its story">
        Headlines are invented observations. Themes and positioning assessments are synthetic
        interpretations.
      </SectionTitle>
      <div className="messaging-grid">
        {project.competitors.map((c) => (
          <Panel key={c.id}>
            <div className="inline-heading">
              <CompanyMark company={c} small />
              <h3>{c.name}</h3>
            </div>
            <blockquote>“{c.headline}”</blockquote>
            <span className="eyebrow">TARGET AUDIENCE</span>
            <p>{c.audience}</p>
            <div className="theme-list">
              {c.themes.map((theme) => (
                <Badge key={theme}>{theme}</Badge>
              ))}
            </div>
            <div className="message-assessment">
              <strong>What stands out</strong>
              <p>{c.strength}</p>
              <strong>The question to resolve</strong>
              <p>{c.watchout}</p>
            </div>
            <Sources
              ids={c.evidenceIds.filter((id) => id.endsWith('03') || id.endsWith('01'))}
              onOpen={onEvidence}
            />
          </Panel>
        ))}
      </div>
    </>
  );
}
