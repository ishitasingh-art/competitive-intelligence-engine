import { useState } from 'react';
import { ScanSearch } from 'lucide-react';
import { trustLabels, type Project } from '../../lib/models';
import { researchGaps } from '../../lib/presentation/research-gaps';
import { Badge, CompanyMark, Sources } from '../ui';

export default function EvidenceGapExplorer({
  project,
  onEvidence,
}: {
  project: Project;
  onEvidence: (ids: string[]) => void;
}) {
  const [companyId, setCompanyId] = useState('all');
  const [state, setState] = useState('all');
  const [query, setQuery] = useState('');
  const gaps = researchGaps(project, companyId, state, query);
  return (
    <section className="gap-explorer" aria-labelledby="gap-title">
      <div className="lab-heading">
        <span className="eyebrow">
          <ScanSearch size={16} /> Research, with its edges visible
        </span>
        <Badge tone="purple">
          {project.synthetic ? 'Synthetic states' : 'Stored research states'}
        </Badge>
      </div>
      <div className="gap-intro">
        <h2 id="gap-title">Evidence Gap Explorer</h2>
        <p>
          Inspect what remains unknown or contradictory. Missing evidence is not proof that a
          capability is absent. These are the existing claim states, not new research conclusions.
        </p>
      </div>
      <div className="gap-filters" role="group" aria-label="Research gap filters">
        <div className="gap-filter-field">
          <label htmlFor="gap-company">Company ownership</label>
          <select id="gap-company" value={companyId} onChange={(e) => setCompanyId(e.target.value)}>
            <option value="all">All companies</option>
            {project.competitors.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </div>
        <div className="gap-filter-field">
          <label htmlFor="gap-state">Gap state</label>
          <select id="gap-state" value={state} onChange={(e) => setState(e.target.value)}>
            <option value="all">Unknown + conflicting</option>
            <option value="unknown">Unknown</option>
            <option value="conflicting">Conflicting</option>
          </select>
        </div>
        <div className="gap-filter-field">
          <label htmlFor="gap-query">Search research gaps</label>
          <input
            id="gap-query"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Dimension, company, claim or source ID"
          />
        </div>
      </div>
      <p className="gap-count" aria-live="polite" aria-atomic="true">
        {gaps.length} matching {gaps.length === 1 ? 'research gap' : 'research gaps'} · Existing
        record order
      </p>
      <div className="gap-records">
        {gaps.map(({ company, claim }) => (
          <article className="gap-record" key={claim.id} aria-labelledby={`gap-${claim.id}`}>
            <div className="gap-owner">
              <CompanyMark company={company} small />
              <span>
                {company.name}
                <small>Claim owner · {claim.id}</small>
              </span>
            </div>
            <div className="gap-claim">
              <Badge tone={claim.status === 'conflicting' ? 'rose' : 'amber'}>
                {claim.status === 'conflicting' ? 'Conflicting information' : 'Unknown information'}
              </Badge>
              <h3 id={`gap-${claim.id}`}>{claim.label}</h3>
              <p>Stored claim: {claim.value}</p>
              <span className="gap-classification">
                Stored classification: {trustLabels[claim.kind]}
                {project.synthetic ? ' · Synthetic' : ''}
              </span>
              <details>
                <summary>Inspect existing context and validation limits</summary>
                <p>
                  {claim.status === 'conflicting'
                    ? 'The stored statements remain unresolved. Inspect the cited record; no reconciliation has been inferred.'
                    : 'The reviewed material does not resolve this claim. Do not interpret an unknown as a missing capability.'}
                </p>
                <span className="eyebrow">Existing company watchout · Broader than this claim</span>
                <p>{company.watchout}</p>
                <p>
                  No new validation questions or answers are generated here. The claim text and
                  existing watchout describe the stored research limits.
                </p>
              </details>
            </div>
            <div className="gap-proof">
              <span className="eyebrow">Claim evidence</span>
              <Sources
                ids={claim.evidenceIds}
                onOpen={onEvidence}
                label={
                  claim.evidenceIds.length
                    ? `Inspect ${company.name} ${claim.label} evidence`
                    : undefined
                }
              />
              {claim.evidenceIds.map((id) => (
                <span className="gap-source-owner" key={id}>
                  {id} ·{' '}
                  {
                    project.competitors.find(
                      (c) => c.id === project.evidence.find((e) => e.id === id)?.competitorId,
                    )?.name
                  }
                </span>
              ))}
              {!claim.evidenceIds.length && (
                <p>
                  No source is attached to this claim. Company-level sources are not substituted as
                  proof.
                </p>
              )}
            </div>
          </article>
        ))}
      </div>
      {!gaps.length && (
        <div className="gap-empty">
          <h3>No research gaps match these filters</h3>
          <p>
            This is a filtered record view, not confirmation of complete research or a resolved
            capability.
          </p>
          <button
            className="button button-secondary"
            onClick={() => {
              setCompanyId('all');
              setState('all');
              setQuery('');
            }}
          >
            Clear gap filters
          </button>
        </div>
      )}
      <details className="gap-trust">
        <summary>How research states differ</summary>
        <dl>
          <dt>Human-verified evidence</dt>
          <dd>Requires actual human-review metadata. No record is upgraded by this explorer.</dd>
          <dt>Source-backed observation</dt>
          <dd>
            Reports what a cited source says; source presence is not independent verification.
          </dd>
          <dt>Vendor assertion</dt>
          <dd>A vendor statement, not an independently established result.</dd>
          <dt>Editorial interpretation</dt>
          <dd>An assessment or hypothesis that requires judgment and validation.</dd>
          <dt>Unknown</dt>
          <dd>The reviewed evidence does not resolve the claim.</dd>
          <dt>Conflicting</dt>
          <dd>
            The stored evidence contains unresolved statements. Neither side is silently preferred.
          </dd>
        </dl>
      </details>
    </section>
  );
}
