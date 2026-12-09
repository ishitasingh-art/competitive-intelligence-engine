import { useState } from 'react';
import { ArrowDown, FlaskConical, Lightbulb } from 'lucide-react';
import type { Project } from '../lib/models';
import { Badge, Panel, Sources } from '../components/ui';

export default function Opportunities({
  project,
  onEvidence,
}: {
  project: Project;
  onEvidence: (ids: string[]) => void;
}) {
  const [filter, setFilter] = useState('All hypotheses');
  const visible = project.opportunities.filter(
    (o) => filter === 'All hypotheses' || o.confidence === filter,
  );
  return (
    <>
      <div className="hypothesis-note">
        <Lightbulb size={20} />
        <div>
          <strong>Signals to investigate. Demand to validate.</strong>
          <p>
            These are{' '}
            {project.synthetic
              ? 'synthetic strategic hypotheses'
              : 'strategic interpretations of public-source research'}
            . Confidence describes the {project.synthetic ? 'demo ' : ''}evidence, not market
            attractiveness or proven buyer demand.
          </p>
        </div>
      </div>
      <div className="toolbar">
        <span className="muted">{visible.length} opportunity hypotheses</span>
        <label className="select-label">
          Confidence
          <select
            aria-label="Confidence"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            {['All hypotheses', 'Moderate', 'Low'].map((value) => (
              <option key={value}>{value}</option>
            ))}
          </select>
        </label>
      </div>
      <div className="opportunity-list">
        {visible.map((o, index) => (
          <Panel className="opportunity-card" key={o.id}>
            <div className="opportunity-number">{String(index + 1).padStart(2, '0')}</div>
            <div className="opportunity-body">
              <div className="inline-heading">
                <Badge tone="purple">{o.impact}</Badge>
                <Badge tone={o.confidence === 'Low' ? 'amber' : 'neutral'}>
                  {o.confidence} confidence
                </Badge>
              </div>
              <h2>{o.title}</h2>
              <p>{o.description}</p>
              <div className="opportunity-details">
                <div>
                  <span className="eyebrow">CUSTOMER SEGMENT HYPOTHESIS</span>
                  <p>{o.segment}</p>
                </div>
                <div>
                  <span className="eyebrow">EVIDENCE COMPLETENESS</span>
                  <p>{o.confidenceRationale}</p>
                </div>
              </div>
              <Sources ids={o.evidenceIds} onOpen={onEvidence} />
              <div className="assumption">
                <span>
                  <ArrowDown size={15} /> Assumption to challenge
                </span>
                <p>{o.assumption}</p>
              </div>
              <div className="validation">
                <FlaskConical size={19} />
                <div>
                  <strong>How to validate</strong>
                  <p>{o.validation}</p>
                </div>
              </div>
            </div>
          </Panel>
        ))}
      </div>
    </>
  );
}
