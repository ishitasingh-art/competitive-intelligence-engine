import type { Project } from '../lib/models';
import { Badge, CompanyMark, Panel, SectionTitle, Sources } from '../components/ui';

export default function Positioning({
  project,
  onEvidence,
}: {
  project: Project;
  onEvidence: (ids: string[]) => void;
}) {
  return (
    <>
      <div className="positioning-layout">
        <Panel className="matrix-panel">
          <SectionTitle eyebrow="POSITIONING MAP" title="The space between the stories">
            <Badge tone="purple">
              {project.synthetic ? 'Synthetic interpretation' : 'Editorial interpretation'}
            </Badge>
          </SectionTitle>
          <p className="muted">
            Illustrative editorial placement. Coordinates are subjective, not measured scores.
          </p>
          <div
            className="position-map"
            role="img"
            aria-label={
              project.synthetic
                ? 'Illustrative map: Cartwise favors packaged self-service, Openlane favors flexibility, Meridian favors complex operations, Northstar sits between approaches.'
                : 'Editorial positioning map of Salesforce, Shopify Plus, Adobe Commerce and BigCommerce. Coordinates are subjective and unmeasured. Read the methodology and company rationales below.'
            }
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
          <Sources
            ids={project.summaryEvidenceIds || ['NS-01', 'CW-01', 'MD-01', 'OL-01']}
            onOpen={onEvidence}
          />
        </Panel>
        <Panel className="narrative-panel">
          <SectionTitle
            eyebrow="MESSAGING OPPORTUNITY"
            title={project.narrative?.title || 'Make the audience unmistakable.'}
          />
          <p>
            {project.narrative?.body ||
              'The demo competitors emphasize launch, scale, or developer control. Northstar can test a more specific story around growing distributors and practical B2B workflows.'}
          </p>
          <blockquote>
            “{project.narrative?.statement || 'B2B commerce, without the complexity.'}”
          </blockquote>
          <Badge tone="purple">
            {project.synthetic
              ? 'Strategic recommendation · synthetic'
              : 'Proposed messaging · For validation'}
          </Badge>
          <h3>What still needs proof</h3>
          <p>
            {project.narrative?.caveat ||
              'Ease of implementation, customer outcomes, and the operational value of the combined editor/API model.'}
          </p>
          <Sources
            ids={project.narrative?.evidenceIds || ['NS-03', 'CW-03', 'MD-03', 'OL-03']}
            onOpen={onEvidence}
          />
        </Panel>
      </div>
      {project.positioningMethodology && (
        <Panel>
          <details>
            <summary>Positioning methodology and limitations</summary>
            <p className="footnote">{project.positioningMethodology}</p>
            <ul className="content-list">
              {project.competitors.map((c) => (
                <li key={c.id}>
                  <strong>{c.name}:</strong> {c.positioningRationale}
                  <Sources ids={c.evidenceIds} onOpen={onEvidence} />
                </li>
              ))}
            </ul>
          </details>
        </Panel>
      )}
      <SectionTitle title="How each platform tells its story">
        {project.synthetic
          ? 'Headlines are invented observations. Themes and positioning assessments are synthetic interpretations.'
          : 'Headlines quote vendor language. Audience descriptions summarize source materials; themes and assessments are editorial interpretations, not measured performance.'}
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
              ids={
                project.synthetic
                  ? c.evidenceIds.filter((id) => id.endsWith('03') || id.endsWith('01'))
                  : c.evidenceIds
              }
              onOpen={onEvidence}
            />
          </Panel>
        ))}
      </div>
    </>
  );
}
