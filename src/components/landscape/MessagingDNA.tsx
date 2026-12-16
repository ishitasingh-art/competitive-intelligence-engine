import { ArrowDownRight, Fingerprint } from 'lucide-react';
import type { Competitor, Project } from '../../lib/models';
import { Badge, CompanyMark, Sources } from '../ui';

export default function MessagingDNA({
  project,
  company,
  onEvidence,
  idPrefix = '',
}: {
  project: Project;
  company: Competitor;
  onEvidence: (ids: string[]) => void;
  idPrefix?: string;
}) {
  return (
    <section
      className="messaging-dna"
      id={`${idPrefix}messaging-dna`}
      aria-labelledby={`${idPrefix}dna-company`}
    >
      <div className="lab-heading">
        <span className="eyebrow">
          <Fingerprint size={16} /> Messaging DNA
        </span>
        <span className="dna-origin">
          {project.synthetic ? 'Fictional research' : 'Vendor language + editorial interpretation'}
        </span>
      </div>
      <div className="dna-identity">
        <CompanyMark company={company} />
        <div>
          <span className="eyebrow">
            {company.role === 'baseline' ? 'Our baseline' : 'Selected competitor'}
          </span>
          <h2 id={`${idPrefix}dna-company`} aria-live="polite" aria-atomic="true">
            {company.name}
          </h2>
        </div>
      </div>
      <p className="dna-archetype">{company.archetype}</p>
      <div className="dna-headline">
        <span className="eyebrow">
          {project.synthetic ? 'Invented primary headline' : 'Primary headline · Vendor language'}
        </span>
        <blockquote>“{company.headline}”</blockquote>
      </div>
      <div className="dna-evidence">
        <div>
          <span className="eyebrow">Company source group</span>
          <span className="dna-source-ids">{company.evidenceIds.join(' / ')}</span>
        </div>
        <Sources
          ids={company.evidenceIds}
          onOpen={onEvidence}
          label={`Inspect ${company.name} sources`}
        />
      </div>
      <div className="dna-audience">
        <ArrowDownRight size={20} aria-hidden="true" />
        <div>
          <span className="eyebrow">
            Target audience · {project.synthetic ? 'Synthetic' : 'Source summary'}
          </span>
          <p>{company.audience}</p>
        </div>
      </div>
      <div className="dna-themes" role="group" aria-labelledby={`${idPrefix}dna-themes-title`}>
        <div className="dna-section-label">
          <h3 id={`${idPrefix}dna-themes-title`}>The messaging threads</h3>
          <span>Stored themes · Equal emphasis · Not scores</span>
        </div>
        <ol>
          {company.themes.map((theme) => (
            <li key={theme}>
              <span aria-hidden="true" className="dna-thread-node" />
              <span>{theme}</span>
            </li>
          ))}
        </ol>
        {!company.themes.length && <p>No messaging themes stored for this company.</p>}
      </div>
      <div
        id={`${idPrefix}selected-positioning`}
        className="dna-positioning"
        role="group"
        aria-labelledby={`${idPrefix}dna-positioning-title`}
      >
        <span className="eyebrow">
          {project.synthetic
            ? 'Synthetic profile interpretation'
            : 'Editorial positioning rationale'}
        </span>
        <h3 id={`${idPrefix}dna-positioning-title`}>
          {company.positioningRationale ? 'Why this placement' : 'The stored positioning story'}
        </h3>
        <p>{company.positioningRationale || company.description}</p>
        <p className="dna-profile-description">
          {company.positioningRationale ? company.description : null}
        </p>
      </div>
      <div className="dna-tensions">
        <div>
          <span className="eyebrow">Strength · Interpretation</span>
          <h3>What stands out</h3>
          <p>{company.strength}</p>
        </div>
        <div>
          <span className="eyebrow">Watchout · Requires validation</span>
          <h3>The question to resolve</h3>
          <p>{company.watchout}</p>
        </div>
      </div>
      <details className="dna-limitations">
        <summary>Interpretation and source limitations</summary>
        <p>
          {project.synthetic
            ? 'All company statements, themes and sources in this project are invented demonstration material.'
            : 'Headlines quote vendor language. Audience descriptions summarize source materials; themes, strengths and watchouts are editorial interpretations, not independently verified advantage.'}
        </p>
        <p>
          Source citations support inspection, not proof of every interpretation. No theme weights,
          sentiment or similarity values are calculated. Read each excerpt, research date and
          limitation in the Evidence Explorer.
        </p>
        <Badge tone="purple">
          {project.synthetic ? 'Synthetic interpretation' : 'For validation · Not human-verified'}
        </Badge>
      </details>
    </section>
  );
}
