import { useState } from 'react';
import CompetitiveLandscape from '../components/landscape/CompetitiveLandscape';
import MessagingDNA from '../components/landscape/MessagingDNA';
import type { Project } from '../lib/models';
import { Badge, Panel, SectionTitle, Sources } from '../components/ui';

export default function Positioning({
  project,
  onEvidence,
  onCompanyChange,
}: {
  project: Project;
  onEvidence: (ids: string[]) => void;
  onCompanyChange: (ids: string[]) => void;
}) {
  const [selectedId, setSelectedId] = useState(project.productId);
  const selected =
    project.competitors.find((company) => company.id === selectedId) ?? project.competitors[0];
  return (
    <>
      <div className="intelligence-lab-layout">
        <CompetitiveLandscape
          project={project}
          selected={selected}
          onSelect={(id) => {
            setSelectedId(id);
            onCompanyChange(project.competitors.find((company) => company.id === id)!.evidenceIds);
          }}
        />
        <MessagingDNA project={project} company={selected} onEvidence={onEvidence} />
      </div>
      <div className="positioning-strategy-context">
        <Panel className="narrative-panel">
          <span className="eyebrow">Our baseline strategy · Separate from selected company</span>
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
    </>
  );
}
