import { useState } from 'react';
import { Lightbulb } from 'lucide-react';
import type { Project } from '../lib/models';
import { Badge } from '../components/ui';
import { StoryPicker, StoryPagination } from '../components/strategy/StoryNavigation';
import {
  CitedResearch,
  NarrativeStage,
  ResearchBoundaries,
} from '../components/strategy/StrategicNarrative';

export default function Opportunities({
  project,
  onEvidence,
  onSelectionChange,
}: {
  project: Project;
  onEvidence: (ids: string[]) => void;
  onSelectionChange: (ids: string[]) => void;
}) {
  const [filter, setFilter] = useState('All hypotheses');
  const [selectedId, setSelectedId] = useState('');
  const visible = project.opportunities.filter(
    (o) => filter === 'All hypotheses' || o.confidence === filter,
  );
  const selected = visible.find((o) => o.id === selectedId) ?? visible[0];
  const choices = visible.map((o) => ({
    id: o.id,
    title: o.title,
    context: `${o.confidence} confidence · ${o.segment}`,
  }));
  const select = (id: string) => {
    setSelectedId(id);
    onSelectionChange(project.opportunities.find((o) => o.id === id)!.evidenceIds);
  };
  return (
    <>
      <div className="strategy-edition">
        <span>
          <Lightbulb size={16} /> Opportunity Stories
        </span>
        <span>Hypotheses to investigate</span>
      </div>
      <div className="story-introduction">
        <h2>
          Signals to investigate.
          <br />
          <em>Demand to validate.</em>
        </h2>
        <p>
          These are{' '}
          {project.synthetic
            ? 'synthetic strategic hypotheses'
            : 'strategic interpretations of public-source research'}
          . Confidence describes the {project.synthetic ? 'demo ' : ''}evidence, not market
          attractiveness or proven buyer demand.
        </p>
      </div>
      <div className="toolbar strategy-filters">
        <p aria-live="polite">{visible.length} opportunity hypotheses · Original source order</p>
        <label className="select-label">
          Confidence
          <select
            aria-label="Confidence"
            value={filter}
            onChange={(event) => {
              const next = event.target.value;
              setFilter(next);
              setSelectedId('');
              onSelectionChange(
                project.opportunities.find(
                  (o) => next === 'All hypotheses' || o.confidence === next,
                )?.evidenceIds ?? [],
              );
            }}
          >
            {['All hypotheses', 'Moderate', 'Low'].map((value) => (
              <option key={value}>{value}</option>
            ))}
          </select>
        </label>
      </div>
      <div className="strategy-layout">
        <StoryPicker
          choices={choices}
          selected={selected?.id}
          onSelect={select}
          label="Choose opportunity story"
        />
        <article
          className="strategic-story"
          id="selected-strategy-story"
          aria-labelledby="strategy-story-title"
        >
          {selected ? (
            <>
              <header className="strategic-story-header">
                <span className="eyebrow">Opportunity hypothesis · {selected.id}</span>
                <Badge tone={selected.confidence === 'Low' ? 'amber' : 'neutral'}>
                  {selected.confidence} confidence
                </Badge>
                <h2 id="strategy-story-title" tabIndex={-1} aria-live="polite" aria-atomic="true">
                  {selected.title}
                </h2>
                <p className="story-audience">
                  <span>Target segment</span>
                  {selected.segment}
                </p>
              </header>
              <div className="strategy-confidence">
                <span className="eyebrow">Confidence rationale · Not a probability</span>
                <p>{selected.confidenceRationale}</p>
              </div>
              <div key={selected.id} className="story-chapters">
                <NarrativeStage stage="Observation" title="The cited research window">
                  <CitedResearch
                    project={project}
                    ids={selected.evidenceIds}
                    onEvidence={onEvidence}
                  />
                </NarrativeStage>
                <NarrativeStage stage="Interpretation" title="What this opportunity proposes">
                  <p className="story-deck">{selected.description}</p>
                  <div className="potential-impact">
                    <span className="eyebrow">Potential impact · Hypothesis</span>
                    <p>{selected.impact}</p>
                  </div>
                </NarrativeStage>
                <NarrativeStage
                  stage="Uncertainty"
                  title="The assumption to challenge"
                  className="uncertainty-stage"
                >
                  <p>
                    Buyer demand and impact remain unproven. The confidence classification does not
                    resolve this assumption.
                  </p>
                  <details className="story-assumption" open>
                    <summary>Read the existing assumption</summary>
                    <p>{selected.assumption}</p>
                  </details>
                </NarrativeStage>
                <NarrativeStage
                  stage="Validation"
                  title="What to test next"
                  className="validation-stage"
                >
                  <p>{selected.validation}</p>
                  <small>
                    This is a proposed validation step. No separate strategic action or measured
                    result is supplied for this hypothesis.
                  </small>
                </NarrativeStage>
              </div>
              <ResearchBoundaries project={project} />
              <StoryPagination
                choices={choices}
                selected={selected.id}
                onSelect={select}
                noun="opportunity"
              />
            </>
          ) : (
            <div className="strategy-empty">
              <h2 id="strategy-story-title">No opportunities match this confidence filter</h2>
              <p>No hypothesis is inferred from an empty result.</p>
              <button
                className="button button-secondary"
                onClick={() => {
                  setFilter('All hypotheses');
                  onSelectionChange(project.opportunities[0]?.evidenceIds ?? []);
                }}
              >
                Clear confidence filter
              </button>
            </div>
          )}
        </article>
      </div>
    </>
  );
}
