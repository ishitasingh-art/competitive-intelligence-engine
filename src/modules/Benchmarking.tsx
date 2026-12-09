import { useState } from 'react';
import { Info, SlidersHorizontal } from 'lucide-react';
import type { DemoProject } from '../lib/models';
import { Badge, CompanyMark, Panel, Sources } from '../components/ui';

export default function Benchmarking({
  project,
  onEvidence,
}: {
  project: DemoProject;
  onEvidence: (ids: string[]) => void;
}) {
  const [filter, setFilter] = useState('all');
  const [onlyGaps, setOnlyGaps] = useState(false);
  const groups: Record<string, string[]> = {
    all: [],
    commercial: ['Starting price', 'Primary ICP'],
    product: ['Storefront approach', 'Account pricing', 'Approval workflows', 'Integrations'],
    proof: ['Customer proof'],
  };
  const labels = project.competitors[0].claims
    .map((c) => c.label)
    .filter(
      (label) =>
        (filter === 'all' || groups[filter].includes(label)) &&
        (!onlyGaps ||
          project.competitors.some(
            (c) => c.claims.find((claim) => claim.label === label)?.status !== 'supported',
          )),
    );
  return (
    <>
      <div className="toolbar">
        <div className="segmented" aria-label="Benchmark category">
          {[
            ['all', 'All dimensions'],
            ['commercial', 'Pricing & ICP'],
            ['product', 'Capabilities'],
            ['proof', 'Customer proof'],
          ].map(([id, label]) => (
            <button key={id} aria-pressed={filter === id} onClick={() => setFilter(id)}>
              {label}
            </button>
          ))}
        </div>
        <label className="checkbox-control">
          <input
            type="checkbox"
            checked={onlyGaps}
            onChange={(e) => setOnlyGaps(e.target.checked)}
          />
          <SlidersHorizontal size={15} /> Show evidence gaps
        </label>
      </div>
      <Panel className="table-panel">
        <div
          className="table-scroll"
          tabIndex={0}
          role="region"
          aria-label="Synthetic competitor comparison, scroll horizontally on small screens"
        >
          <table className="benchmark-table">
            <caption className="sr-only">
              Synthetic feature, pricing, audience and proof comparison. All amounts and claims are
              fictional.
            </caption>
            <thead>
              <tr>
                <th scope="col">
                  Comparison dimension
                  <span className="table-subtitle">All information is synthetic</span>
                </th>
                {project.competitors.map((c) => (
                  <th
                    scope="col"
                    key={c.id}
                    className={c.role === 'baseline' ? 'baseline-cell' : ''}
                  >
                    <div className="table-company">
                      <CompanyMark company={c} small />
                      <span>{c.name}</span>
                    </div>
                    <Badge tone={c.role === 'baseline' ? 'purple' : 'neutral'}>
                      {c.role === 'baseline' ? 'Our baseline' : 'Competitor'}
                    </Badge>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {labels.map((label) => (
                <tr key={label}>
                  <th scope="row">{label}</th>
                  {project.competitors.map((c) => {
                    const claim = c.claims.find((item) => item.label === label)!;
                    return (
                      <td key={c.id} className={c.role === 'baseline' ? 'baseline-cell' : ''}>
                        <p>{claim.value}</p>
                        {claim.status !== 'supported' && (
                          <Badge tone={claim.status === 'conflicting' ? 'rose' : 'amber'}>
                            {claim.status === 'conflicting' ? 'Conflicting' : 'Unknown'}
                          </Badge>
                        )}
                        {claim.kind === 'vendor-claim' && <Badge>Vendor claim · synthetic</Badge>}
                        <Sources
                          ids={claim.evidenceIds}
                          onOpen={onEvidence}
                          label={
                            claim.evidenceIds.length
                              ? `${claim.evidenceIds.join(' · ')}`
                              : undefined
                          }
                        />
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {!labels.length && (
          <div className="inline-empty">
            <h3>No gaps in this category</h3>
            <p>Try a different category or show all comparison fields.</p>
            <button
              className="button button-secondary"
              onClick={() => {
                setFilter('all');
                setOnlyGaps(false);
              }}
            >
              Reset filters
            </button>
          </div>
        )}
      </Panel>
      <div className="info-note">
        <Info size={18} />
        <p>
          <strong>Compare the conditions, not just the number.</strong> Demo prices use different
          billing terms and exclude different costs. “Unknown” means no support in the reviewed demo
          evidence; it does not establish that a capability is absent.
        </p>
      </div>
    </>
  );
}
