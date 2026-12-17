import { useState } from 'react';
import { Check, MessageSquare, Shield, TriangleAlert } from 'lucide-react';
import type { Project } from '../lib/models';
import { Badge, CompanyMark, Panel, SectionTitle, Sources } from '../components/ui';

export default function Battlecards({
  project,
  onEvidence,
  initialCompetitor,
  onSelectionChange,
}: {
  project: Project;
  onEvidence: (ids: string[]) => void;
  initialCompetitor?: string;
  onSelectionChange: (ids: string[]) => void;
}) {
  const competitors = project.competitors.filter((c) => c.role === 'competitor');
  const [selected, setSelected] = useState(
    competitors.some((c) => c.id === initialCompetitor) ? initialCompetitor! : competitors[0].id,
  );
  const company = competitors.find((c) => c.id === selected)!;
  const card = project.battlecards.find((c) => c.competitorId === selected)!;
  return (
    <>
      <div className="company-tabs" role="group" aria-label="Select a battlecard">
        {competitors.map((c) => (
          <button
            key={c.id}
            aria-pressed={selected === c.id}
            aria-controls="selected-battlecard"
            onClick={() => {
              setSelected(c.id);
              onSelectionChange(
                project.battlecards.find((card) => card.competitorId === c.id)!.evidenceIds,
              );
            }}
          >
            <CompanyMark company={c} small />
            <span>{c.name}</span>
          </button>
        ))}
      </div>
      <section
        className="panel battlecard-summary"
        id="selected-battlecard"
        aria-labelledby="battlecard-title"
      >
        <CompanyMark company={company} />
        <div>
          <div className="inline-heading">
            <h2 id="battlecard-title" aria-live="polite" aria-atomic="true">
              {company.name}
            </h2>
            <Badge tone="purple">
              {project.synthetic
                ? 'Synthetic battlecard'
                : 'Researched battlecard · Strategic interpretation'}
            </Badge>
          </div>
          <p>{card.summary}</p>
        </div>
        <Sources ids={card.evidenceIds} onOpen={onEvidence} />
      </section>
      <div className="two-column battlecard-fit">
        <Panel>
          <SectionTitle
            title="Where we can win"
            action={<Check className="text-teal" size={20} />}
          />
          <Badge tone="purple">Strategic interpretation</Badge>
          <ul className="content-list">
            {card.wins.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Panel>
        <Panel>
          <SectionTitle
            title="Where we may lose"
            action={<TriangleAlert className="text-amber" size={20} />}
          />
          <Badge tone="amber">Fit and evidence caveats</Badge>
          <ul className="content-list">
            {card.losses.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Panel>
      </div>
      <div className="two-column battle-details">
        <Panel>
          <SectionTitle title="Handle the hard questions" action={<MessageSquare size={18} />} />
          {card.objections.map((item) => (
            <details className="objection" key={item.question} open>
              <summary>{item.question}</summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </Panel>
        <Panel>
          <SectionTitle title="Start with discovery" action={<Shield size={18} />} />
          <ol className="discovery-list">
            {card.discovery.map((question) => (
              <li key={question}>{question}</li>
            ))}
          </ol>
          <div className="position-statement">
            <span className="eyebrow">SUGGESTED DIFFERENTIATION STATEMENT</span>
            <p>{card.statement}</p>
          </div>
        </Panel>
      </div>
      <div className="info-note">
        <Shield size={18} />
        <p>
          Suggested sales language is{' '}
          {project.synthetic ? 'synthetic strategy' : 'strategic interpretation'}, not a verified
          competitive claim. Confirm current capabilities and customer fit before using it in a real
          sales conversation.
        </p>
      </div>
    </>
  );
}
