import type { ReactNode } from 'react';
import type { Project } from '../../lib/models';
import { formatDate } from '../../lib/analysis';
import { strategySources } from '../../lib/presentation/strategy-context';
import { Sources } from '../ui';

export function NarrativeStage({
  stage,
  title,
  children,
  className = '',
}: {
  stage: string;
  title: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={`narrative-stage ${className}`}>
      <div className="narrative-stage-heading">
        <span className="eyebrow">{stage}</span>
        <h3>{title}</h3>
      </div>
      <div className="narrative-stage-body">{children}</div>
    </section>
  );
}

export function CitedResearch({
  project,
  ids,
  onEvidence,
}: {
  project: Project;
  ids: string[];
  onEvidence: (ids: string[]) => void;
}) {
  const records = strategySources(project, ids);
  return (
    <div className="cited-research">
      <p>
        {project.synthetic
          ? 'Invented source material for this fictional strategy.'
          : 'Cited vendor material, not independently verified observations.'}{' '}
        Citations allow inspection; they do not prove the interpretation or a causal relationship.
      </p>
      <Sources ids={ids} onOpen={onEvidence} label="Inspect this strategy’s evidence" />
      <span className="strategy-source-ids">{ids.join(' / ')}</span>
      <details className="source-context">
        <summary>Source ownership, dates and limits</summary>
        <ul>
          {records.map((source) => (
            <li key={source.id}>
              <button className="source-button" onClick={() => onEvidence([source.id])}>
                {source.id} ·{' '}
                {project.competitors.find((company) => company.id === source.competitorId)?.name}
              </button>
              <span>{source.title}</span>
              <small>
                {source.synthetic ? 'Fictional research date' : 'Retrieval date'}:{' '}
                {formatDate(source.researchDate)} · {source.verificationStatus}
              </small>
              <p>{source.note}</p>
            </li>
          ))}
        </ul>
        {!records.length && <p>No source records supplied for this strategy.</p>}
      </details>
    </div>
  );
}

export function ResearchBoundaries({ project }: { project: Project }) {
  return (
    <div className="strategy-boundaries">
      <p>
        {project.synthetic
          ? 'Fictional strategy, sources and dates. No actual buyer demand or business outcome is established.'
          : 'Dated public-source research. Vendor assertions and editorial strategy have not been independently or human-verified.'}{' '}
        Evidence coverage is not factual accuracy.
      </p>
      {!!project.researchLimitations?.length && (
        <details>
          <summary>Read the original research limitations</summary>
          <ul>
            {project.researchLimitations.map((limit) => (
              <li key={limit}>{limit}</li>
            ))}
          </ul>
        </details>
      )}
    </div>
  );
}
