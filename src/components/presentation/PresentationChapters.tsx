import type { Competitor, Project } from '../../lib/models';
import { trustLabels } from '../../lib/models';
import { formatDate } from '../../lib/analysis';
import { briefingFindings } from '../../lib/presentation/briefing';
import { researchGaps } from '../../lib/presentation/research-gaps';
import { recommendationAudience } from '../../lib/presentation/strategy-context';
import CompetitiveLandscape from '../landscape/CompetitiveLandscape';
import MessagingDNA from '../landscape/MessagingDNA';
import { Sources } from '../ui';
import { CitedResearch } from '../strategy/StrategicNarrative';

export type ChapterProps = {
  project: Project;
  chapter: number;
  company: Competitor | undefined;
  onCompany: (id: string) => void;
  opportunityId: string;
  onOpportunity: (id: string) => void;
  recommendationId: string;
  onRecommendation: (id: string) => void;
  onEvidence: (ids: string[]) => void;
};
function Missing({ children }: { children: string }) {
  return (
    <p className="presentation-missing">{children} No information is inferred to fill this gap.</p>
  );
}

export default function PresentationChapters({
  project,
  chapter,
  company,
  onCompany,
  opportunityId,
  onOpportunity,
  recommendationId,
  onRecommendation,
  onEvidence,
}: ChapterProps) {
  const lead = briefingFindings(project)[0];
  const opportunity =
    project.opportunities.find((o) => o.id === opportunityId) ?? project.opportunities[0];
  const recommendation =
    project.recommendations.find((r) => r.id === recommendationId) ?? project.recommendations[0];
  const gaps = researchGaps(project);
  if (chapter === 0)
    return (
      <div className="presentation-opening">
        <section className="presentation-lead" aria-label="Editorially selected finding">
          <p className="presentation-tag">
            {project.synthetic ? 'Synthetic interpretation' : 'Strategic interpretation'} ·
            Editorial selection, not a ranking
          </p>
          {lead ? (
            <>
              <h2>{lead.title}</h2>
              <p className="presentation-deck">{lead.body}</p>
              <Sources
                ids={lead.evidenceIds}
                onOpen={onEvidence}
                label="Inspect lead finding sources"
              />
              <p className="presentation-fine">
                No confidence rating is supplied for this finding. Citations permit inspection; they
                do not prove the interpretation.
              </p>
            </>
          ) : (
            <Missing>No lead finding is stored.</Missing>
          )}
        </section>
        <aside className="presentation-context" aria-label="Research context">
          <span className="presentation-label">The research window</span>
          <h2>{project.name}</h2>
          <p>{project.summary}</p>
          <Sources
            ids={project.summaryEvidenceIds ?? []}
            onOpen={onEvidence}
            label="Inspect research context sources"
          />
          <dl>
            <div>
              <dt>Category</dt>
              <dd>{project.category || 'Not supplied'}</dd>
            </div>
            <div>
              <dt>{project.synthetic ? 'Fictional snapshot' : 'Research retrieved'}</dt>
              <dd>{formatDate(project.snapshotDate)}</dd>
            </div>
          </dl>
        </aside>
      </div>
    );
  if (chapter === 1)
    return company ? (
      <div className="presentation-landscape-layout">
        <CompetitiveLandscape
          project={project}
          selected={company}
          onSelect={onCompany}
          idPrefix="presentation-"
        />
        <section
          className="presentation-company"
          id="presentation-messaging-dna"
          aria-label="Selected company context"
        >
          <span className="presentation-label">
            {company.role === 'baseline' ? 'Our baseline' : 'Selected competitor'} · Profile
            interpretation
          </span>
          <h2 id="presentation-selected-positioning" aria-live="polite">
            {company.name}
          </h2>
          <p className="presentation-deck">{company.description}</p>
          <h3>Why this placement</h3>
          <p>
            {company.positioningRationale || 'A separate positioning rationale is not supplied.'}
          </p>
          <Sources
            ids={company.evidenceIds}
            onOpen={onEvidence}
            label="Inspect landscape company sources"
          />
          <div className="presentation-method">
            <h3>Read the map responsibly</h3>
            <p>
              {project.positioningMethodology ||
                'Project-specific methodology is not supplied. Placement remains illustrative and subjective, not a measured capability score or market ranking.'}
            </p>
          </div>
        </section>
      </div>
    ) : (
      <Missing>No company profiles are stored.</Missing>
    );
  if (chapter === 2)
    return (
      <>
        {company ? (
          <>
            <label className="presentation-record-picker">
              Company in presentation
              <select
                aria-label="Company in presentation"
                value={company.id}
                onChange={(e) => onCompany(e.target.value)}
              >
                {project.competitors.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </label>
            <div className="presentation-messaging-layout">
              <MessagingDNA
                project={project}
                company={company}
                onEvidence={onEvidence}
                idPrefix="presentation-"
              />
              <section
                className="presentation-narrative"
                aria-label="Baseline positioning narrative"
              >
                <span className="presentation-label">
                  Our baseline strategy · Separate from selected company
                </span>
                {project.narrative ? (
                  <>
                    <h2>{project.narrative.title}</h2>
                    <p>{project.narrative.body}</p>
                    <blockquote>{project.narrative.statement}</blockquote>
                    <span className="presentation-tag">
                      {project.synthetic
                        ? 'Synthetic recommendation'
                        : 'Proposed messaging · For validation'}
                    </span>
                    <h3>What still needs proof</h3>
                    <p>{project.narrative.caveat}</p>
                    <Sources
                      ids={project.narrative.evidenceIds}
                      onOpen={onEvidence}
                      label="Inspect positioning narrative sources"
                    />
                  </>
                ) : (
                  <Missing>No structured baseline narrative is stored.</Missing>
                )}
              </section>
            </div>
          </>
        ) : (
          <Missing>No company messaging is stored.</Missing>
        )}
      </>
    );
  if (chapter === 3)
    return opportunity ? (
      <>
        <label className="presentation-record-picker">
          Opportunity to present
          <select
            aria-label="Opportunity to present"
            value={opportunity.id}
            onChange={(e) => onOpportunity(e.target.value)}
          >
            {project.opportunities.map((o) => (
              <option value={o.id} key={o.id}>
                {o.title}
              </option>
            ))}
          </select>
        </label>
        <div className="presentation-opportunity-layout">
          <section className="presentation-opportunity">
            <span className="presentation-label">{opportunity.id} · Opportunity hypothesis</span>
            <h2>{opportunity.title}</h2>
            <p className="presentation-deck">{opportunity.description}</p>
            <dl>
              <div>
                <dt>Target segment</dt>
                <dd>{opportunity.segment}</dd>
              </div>
              <div>
                <dt>Potential impact · Hypothesis</dt>
                <dd>{opportunity.impact}</dd>
              </div>
            </dl>
            <CitedResearch
              project={project}
              ids={opportunity.evidenceIds}
              onEvidence={onEvidence}
            />
          </section>
          <aside
            className="presentation-validation"
            aria-label="Opportunity uncertainty and validation"
          >
            <span className="presentation-tag">
              {opportunity.confidence} confidence · Not a probability
            </span>
            <h3>Confidence rationale</h3>
            <p>{opportunity.confidenceRationale}</p>
            <h3>The assumption to challenge</h3>
            <p>{opportunity.assumption}</p>
            <h3>What to validate</h3>
            <p>{opportunity.validation}</p>
            <p className="presentation-fine">
              Buyer demand and impact remain unproven. No separate action or achieved result is
              supplied for this hypothesis.
            </p>
          </aside>
        </div>
      </>
    ) : (
      <Missing>No opportunity hypotheses are stored.</Missing>
    );
  if (chapter === 4)
    return recommendation ? (
      <>
        <label className="presentation-record-picker">
          Recommendation to present
          <select
            aria-label="Recommendation to present"
            value={recommendation.id}
            onChange={(e) => onRecommendation(e.target.value)}
          >
            {project.recommendations.map((r) => (
              <option value={r.id} key={r.id}>
                {r.title}
              </option>
            ))}
          </select>
        </label>
        <div className="presentation-action-layout">
          <section className="presentation-action">
            <span className="presentation-label">
              {recommendation.id} · {recommendation.category} · {recommendation.priority} priority ·{' '}
              {recommendation.effort} effort (editorial estimate)
            </span>
            <h2>{recommendation.title}</h2>
            <p className="presentation-fine">
              Standalone stored recommendation. Adjacent chapters do not establish a causal
              relationship.
            </p>
            <h3>The proposed action</h3>
            <p className="presentation-deck">{recommendation.action}</p>
            <h3>Why this action</h3>
            <p>{recommendation.rationale}</p>
            <dl>
              <div>
                <dt>Target audience</dt>
                <dd>
                  {recommendationAudience(recommendation) ||
                    'Not supplied for this recommendation.'}
                </dd>
              </div>
            </dl>
            <CitedResearch
              project={project}
              ids={recommendation.evidenceIds}
              onEvidence={onEvidence}
            />
          </section>
          <aside
            className="presentation-experiment"
            aria-label="Proposed experiment and success metric"
          >
            <span className="presentation-label">Design the learning loop</span>
            <h3>Suggested experiment</h3>
            <p>{recommendation.experiment}</p>
            <h3>Proposed success metric</h3>
            <p>{recommendation.metric}</p>
            <p className="presentation-fine">
              These are proposals, not achieved results. No individual confidence rating, assumption
              statement or impact estimate is supplied for this recommendation.
            </p>
          </aside>
        </div>
      </>
    ) : (
      <Missing>No GTM recommendations are stored.</Missing>
    );
  return (
    <div className="presentation-boundaries-layout">
      <section className="presentation-boundaries">
        <h2>Keep the questions open.</h2>
        <p className="presentation-deck">
          {project.synthetic
            ? 'Every company, claim, source, date and strategic output in this project is fictional demonstration material.'
            : 'Vendor assertions and editorial strategy have not been independently or human-verified. Evidence coverage is not factual accuracy.'}
        </p>
        <h3>Original research limitations</h3>
        {project.researchLimitations?.length ? (
          <ul>
            {project.researchLimitations.map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>
        ) : (
          <Missing>No project-specific limitations are stored.</Missing>
        )}
        <h3>Unresolved evidence states</h3>
        <p>Missing evidence does not prove absence. Conflicting statements remain unresolved.</p>
        {gaps.length ? (
          <ul className="presentation-gaps">
            {gaps.map(({ company, claim }) => (
              <li key={claim.id}>
                <div className="presentation-gap-title">
                  <strong>
                    {company.name} · {claim.label}
                  </strong>
                  <span className="presentation-tag">
                    {trustLabels[claim.kind]} · {claim.status}
                  </span>
                </div>
                <p>{claim.value}</p>
                <Sources
                  ids={claim.evidenceIds}
                  onOpen={onEvidence}
                  label={`Inspect ${claim.id} evidence`}
                />
              </li>
            ))}
          </ul>
        ) : (
          <p>
            No unknown or conflicting claim states are stored. This does not establish complete
            research.
          </p>
        )}
      </section>
      <aside className="presentation-next-steps">
        <span className="presentation-label">
          Original validation requirements · Not new recommendations
        </span>
        <h2>The work still to do</h2>
        {!project.opportunities.length && !project.recommendations.length && (
          <Missing>No validation requirements are stored.</Missing>
        )}
        {project.opportunities.map((o) => (
          <section key={o.id}>
            <span className="presentation-tag">{o.id} · Opportunity hypothesis</span>
            <h3>{o.title}</h3>
            <p>{o.validation}</p>
            <Sources ids={o.evidenceIds} onOpen={onEvidence} label={`Inspect ${o.id} sources`} />
          </section>
        ))}
        {project.recommendations.map((r) => (
          <section key={r.id}>
            <span className="presentation-tag">{r.id} · Proposed experiment</span>
            <h3>{r.title}</h3>
            <p>{r.experiment}</p>
            <p>
              <strong>Proposed success metric:</strong> {r.metric}
            </p>
            <Sources ids={r.evidenceIds} onOpen={onEvidence} label={`Inspect ${r.id} sources`} />
          </section>
        ))}
      </aside>
    </div>
  );
}
