import { useState } from 'react';
import { ArrowUpRight, FlaskConical, Target } from 'lucide-react';
import type { Project } from '../lib/models';
import { Badge } from '../components/ui';
import { recommendationAudience } from '../lib/presentation/strategy-context';
import { StoryPicker, StoryPagination } from '../components/strategy/StoryNavigation';
import {
  CitedResearch,
  NarrativeStage,
  ResearchBoundaries,
} from '../components/strategy/StrategicNarrative';

export default function Recommendations({
  project,
  onEvidence,
  onSelectionChange,
}: {
  project: Project;
  onEvidence: (ids: string[]) => void;
  onSelectionChange: (ids: string[]) => void;
}) {
  const [category, setCategory] = useState('All actions');
  const [selectedId, setSelectedId] = useState('');
  const recommendations = project.recommendations.filter(
    (r) => category === 'All actions' || r.category === category,
  );
  const selected = recommendations.find((r) => r.id === selectedId) ?? recommendations[0];
  const choices = recommendations.map((r) => ({
    id: r.id,
    title: r.title,
    context: `${r.priority} priority · ${r.category} · ${r.effort} effort`,
  }));
  const select = (id: string) => {
    setSelectedId(id);
    onSelectionChange(project.recommendations.find((r) => r.id === id)!.evidenceIds);
  };
  return (
    <>
      <div className="strategy-edition">
        <span>
          <ArrowUpRight size={16} /> GTM Action Studio
        </span>
        <span>Proposed actions · For validation</span>
      </div>
      <div className="story-introduction">
        <h2>
          From a strategic idea
          <br />
          <em>to a testable move.</em>
        </h2>
        <p>
          Prioritized experiments for{' '}
          {project.synthetic ? 'the demo baseline' : 'Salesforce Commerce Cloud'}. Explore the
          recommendation, inspect its cited context, then review the proposed experiment. Shared
          citations do not establish causal links between separate strategies.
        </p>
      </div>
      <div className="toolbar strategy-filters">
        <div className="segmented wrapping" role="group" aria-label="Recommendation category">
          {['All actions', 'Messaging', 'Campaign', 'Enablement', 'Content'].map((value) => (
            <button
              key={value}
              aria-pressed={category === value}
              onClick={() => {
                setCategory(value);
                setSelectedId('');
                onSelectionChange(
                  project.recommendations.find(
                    (r) => value === 'All actions' || r.category === value,
                  )?.evidenceIds ?? [],
                );
              }}
            >
              {value}
            </button>
          ))}
        </div>
        <p aria-live="polite">{recommendations.length} actions · Editorial source order</p>
      </div>
      <div className="strategy-layout">
        <StoryPicker
          choices={choices}
          selected={selected?.id}
          onSelect={select}
          label="Choose GTM recommendation"
        />
        <article
          id="selected-strategy-story"
          className="strategic-story"
          aria-labelledby="strategy-story-title"
        >
          {selected ? (
            <>
              <header className="strategic-story-header">
                <span className="eyebrow">Editorial recommendation · {selected.id}</span>
                <div className="strategy-record-labels">
                  <Badge tone={selected.priority === 'P1' ? 'purple' : 'neutral'}>
                    {selected.priority} priority
                  </Badge>
                  <Badge>{selected.category}</Badge>
                  <span>{selected.effort} effort · Editorial estimate</span>
                </div>
                <h2 id="strategy-story-title" tabIndex={-1} aria-live="polite" aria-atomic="true">
                  {selected.title}
                </h2>
                <p className="story-audience">
                  <span>Target audience</span>
                  {recommendationAudience(selected) ?? 'Not specified for this recommendation.'}
                </p>
              </header>
              <div className="strategy-confidence">
                <span className="eyebrow">For validation · Outcomes unmeasured</span>
                <p>
                  No individual confidence rating, assumption statement or impact estimate is
                  supplied for this recommendation. Proposed success metrics are test targets, not
                  achieved results.
                </p>
              </div>
              <div key={selected.id} className="story-chapters">
                <NarrativeStage stage="Observation" title="Research context to inspect">
                  <CitedResearch
                    project={project}
                    ids={selected.evidenceIds}
                    onEvidence={onEvidence}
                  />
                </NarrativeStage>
                <NarrativeStage stage="Interpretation" title="Why this action is proposed">
                  <p className="story-deck">{selected.rationale}</p>
                </NarrativeStage>
                <NarrativeStage stage="Uncertainty" title="Impact remains a question">
                  <p>
                    Expected or hypothesised impact is not separately specified. Assess the cited
                    source limitations before treating the recommendation as a decision.
                  </p>
                </NarrativeStage>
                <NarrativeStage
                  stage="Proposed action"
                  title="The strategic move"
                  className="proposed-action-stage"
                >
                  <p className="story-deck">{selected.action}</p>
                </NarrativeStage>
                <NarrativeStage
                  stage="Validation"
                  title="Design the learning loop"
                  className="validation-stage"
                >
                  <p>
                    The experiment and metric below are proposals. No campaign outcome is
                    established.
                  </p>
                  <details className="action-validation">
                    <summary>Review experiment and proposed success metric</summary>
                    <div className="experiment-detail">
                      <FlaskConical size={18} />
                      <div>
                        <h4>Suggested experiment</h4>
                        <p>{selected.experiment}</p>
                      </div>
                    </div>
                    <div className="experiment-detail">
                      <Target size={18} />
                      <div>
                        <h4>Proposed success metric</h4>
                        <p>{selected.metric}</p>
                      </div>
                    </div>
                  </details>
                </NarrativeStage>
              </div>
              <ResearchBoundaries project={project} />
              <StoryPagination
                choices={choices}
                selected={selected.id}
                onSelect={select}
                noun="recommendation"
              />
            </>
          ) : (
            <div className="strategy-empty">
              <h2 id="strategy-story-title">No recommendations in this category</h2>
              <p>No new action is inferred from an empty category.</p>
              <button
                className="button button-secondary"
                onClick={() => {
                  setCategory('All actions');
                  onSelectionChange(project.recommendations[0]?.evidenceIds ?? []);
                }}
              >
                Show all actions
              </button>
            </div>
          )}
        </article>
      </div>
      <p className="strategy-final-note">
        Priority and effort are illustrative editorial judgments. No campaigns have run, no results
        have been measured, and no paid services are connected.
      </p>
    </>
  );
}
