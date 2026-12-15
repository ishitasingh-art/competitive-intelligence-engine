import { useState } from 'react';
import { ArrowRight, BookOpen, ChevronRight } from 'lucide-react';
import type { Project } from '../../lib/models';
import { briefingFindings } from '../../lib/presentation/briefing';
import { Sources } from '../ui';

export default function IntelligenceBriefing({
  project,
  onEvidence,
  onFindingChange,
}: {
  project: Project;
  onEvidence: (ids: string[]) => void;
  onFindingChange: (ids: string[]) => void;
}) {
  const findings = briefingFindings(project);
  const [selectedTitle, setSelectedTitle] = useState('');
  const selected = findings.find((finding) => finding.title === selectedTitle) ?? findings[0];
  if (!selected) return null;
  return (
    <section className="intelligence-briefing" aria-label="Intelligence briefing">
      <div className="briefing-edition">
        <span>
          <BookOpen size={14} /> The intelligence briefing
        </span>
        <span>
          {project.synthetic ? 'Fictional demonstration' : 'B2B commerce · Research snapshot'}
        </span>
      </div>
      <div className="briefing-grid">
        <article className="briefing-story" id="briefing-story" aria-labelledby="briefing-headline">
          <span className="briefing-kicker">
            {project.synthetic ? 'Synthetic interpretation' : 'Strategic interpretation'}
            <span>Editorial selection · Not a ranking</span>
          </span>
          <h2
            className="briefing-headline"
            id="briefing-headline"
            aria-live="polite"
            aria-atomic="true"
          >
            {selected.title}
          </h2>
          <p className="briefing-deck">{selected.body}</p>
          <div className="briefing-proof">
            <span className="eyebrow">Follow the evidence</span>
            <Sources
              ids={selected.evidenceIds}
              onOpen={onEvidence}
              label="Inspect this finding’s sources"
            />
            <span className="briefing-source-ids">{selected.evidenceIds.join(' / ')}</span>
          </div>
          <details className="briefing-disclosure">
            <summary>
              How to read this finding <ChevronRight size={16} />
            </summary>
            <p>
              {project.synthetic
                ? 'This finding and its supporting excerpts are invented demonstration material. No company facts or strategic outcomes are established.'
                : 'This is an interpretation of the selected vendor material, not independently verified competitive advantage. Compare the excerpts, scope and limitations before using it in a decision.'}
            </p>
            <p>
              No confidence rating is supplied for this finding. Evidence coverage is not factual
              accuracy.
            </p>
          </details>
        </article>
        <aside className="briefing-rail" aria-label="Explore briefing findings">
          <div className="briefing-rail-heading">
            <span className="eyebrow">Where to pay attention</span>
            <span>
              Explore the findings <ArrowRight size={15} />
            </span>
          </div>
          <div className="briefing-choices" role="group" aria-label="Select briefing finding">
            {findings.map((finding, index) => (
              <button
                key={finding.title}
                aria-pressed={finding === selected}
                aria-controls="briefing-story"
                onClick={() => {
                  setSelectedTitle(finding.title);
                  onFindingChange(finding.evidenceIds);
                }}
              >
                <span className="briefing-index" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span>{finding.title}</span>
                <ChevronRight size={17} />
              </button>
            ))}
          </div>
          <p className="briefing-rail-note">
            Authored source order. Select a finding to inspect the interpretation and its cited
            sources.
          </p>
          <p className="briefing-rail-statement">
            A source tells you what was said.
            <br />A hypothesis asks what to test.
          </p>
        </aside>
      </div>
    </section>
  );
}
