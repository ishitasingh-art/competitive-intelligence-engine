import { useState } from 'react';
import { ArrowUpRight, FlaskConical, Target } from 'lucide-react';
import type { Project } from '../lib/models';
import { Badge, Panel, Sources } from '../components/ui';

export default function Recommendations({
  project,
  onEvidence,
}: {
  project: Project;
  onEvidence: (ids: string[]) => void;
}) {
  const [category, setCategory] = useState('All actions');
  const recommendations = project.recommendations.filter(
    (r) => category === 'All actions' || r.category === category,
  );
  return (
    <>
      <div className="strategy-intro">
        <div className="strategy-symbol">
          <ArrowUpRight size={24} />
        </div>
        <div>
          <h2>Turn the landscape into your next move.</h2>
          <p>
            Prioritized experiments for{' '}
            {project.synthetic ? 'the demo baseline' : 'Salesforce Commerce Cloud'}. Every action
            includes its rationale, supporting evidence, and a proposed way to measure learning.
          </p>
        </div>
        <Badge tone="purple">
          {project.synthetic
            ? 'Synthetic recommendations'
            : 'Strategic recommendations · For validation'}
        </Badge>
      </div>
      <div className="toolbar">
        <div className="segmented wrapping" role="group" aria-label="Recommendation category">
          {['All actions', 'Messaging', 'Campaign', 'Enablement', 'Content'].map((value) => (
            <button
              key={value}
              aria-pressed={category === value}
              onClick={() => setCategory(value)}
            >
              {value}
            </button>
          ))}
        </div>
        <span className="muted">{recommendations.length} actions</span>
      </div>
      <div className="recommendation-list">
        {recommendations.map((r) => (
          <Panel className="recommendation-card" key={r.id}>
            <div className="recommendation-top">
              <Badge tone={r.priority === 'P1' ? 'purple' : 'neutral'}>{r.priority} priority</Badge>
              <Badge>{r.category}</Badge>
              <span className="effort">{r.effort} effort · Editorial estimate</span>
            </div>
            <h2>{r.title}</h2>
            <p className="recommendation-rationale">{r.rationale}</p>
            {r.targetAudience && (
              <p className="footnote">
                <strong>Target audience:</strong> {r.targetAudience}
              </p>
            )}
            <div className="action-detail">
              <span className="eyebrow">RECOMMENDED ACTION</span>
              <p>{r.action}</p>
            </div>
            <div className="experiment-grid">
              <div>
                <FlaskConical size={18} />
                <div>
                  <strong>Suggested experiment</strong>
                  <p>{r.experiment}</p>
                </div>
              </div>
              <div>
                <Target size={18} />
                <div>
                  <strong>Proposed success metric</strong>
                  <p>{r.metric}</p>
                </div>
              </div>
            </div>
            <Sources ids={r.evidenceIds} onOpen={onEvidence} />
          </Panel>
        ))}
      </div>
      <p className="footnote">
        Priority and effort are illustrative editorial judgments. No campaigns have run, no results
        have been measured, and no paid services are connected.
      </p>
    </>
  );
}
