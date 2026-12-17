import { useState } from 'react';
import { BookOpen } from 'lucide-react';
import { analysisSections, type AnalysisItem, type AnalysisResult } from '../../lib/ai/output';
import { Badge, Panel } from '../ui';
export default function AnalysisResults({
  result,
  onInspect,
  evidenceCount = 0,
}: {
  result: AnalysisResult;
  onInspect: (id: string) => void;
  evidenceCount?: number;
}) {
  const [section, setSection] = useState<(typeof analysisSections)[number][0]>('observations');
  const items = analysisSections.flatMap<AnalysisItem>(([key]) => result[key]);
  const title = analysisSections.find(([key]) => key === section)![1];
  return (
    <>
      <div className="simulation-stats">
        <Panel>
          <strong>{result.observations.length}</strong>
          <span>Supplied observations · unverified</span>
        </Panel>
        <Panel>
          <strong>{items.filter((i) => i.status === 'unknown').length}</strong>
          <span>Explicit unknown outputs</span>
        </Panel>
        <Panel>
          <strong>0</strong>
          <span>Automatically verified facts</span>
        </Panel>
      </div>
      <div className="analysis-navigation" role="group" aria-label="Analysis categories">
        {analysisSections.map(([key, label]) => (
          <button key={key} aria-pressed={section === key} onClick={() => setSection(key)}>
            {label}
            <span>{result[key].length}</span>
          </button>
        ))}
      </div>
      <div className="section-heading">
        <h2>{title}</h2>
        <Badge tone="purple">
          {result.mode === 'simulated' ? 'SIMULATED · Fixed rules' : 'AI-GENERATED · Unverified'}
        </Badge>
      </div>
      {!result[section].length ? (
        <Panel>
          <div className="inline-empty">
            <BookOpen size={25} />
            <h3>
              {section === 'battlecardRecommendations'
                ? 'No competitors added'
                : evidenceCount > 0
                  ? 'No observations returned'
                  : 'No supplied observations'}
            </h3>
            <p>
              {section === 'battlecardRecommendations'
                ? 'Battlecards require a named competitor. Start a new project to change the competitor list.'
                : 'This result contains no observation items. Inspect source records and category-specific unknown states; missing information is not proof of absence.'}
            </p>
          </div>
        </Panel>
      ) : (
        <div className="analysis-items">
          {result[section].map((item) => (
            <Panel className="analysis-item" key={item.id}>
              <div className="inline-heading">
                <Badge tone="purple">
                  {item.simulated
                    ? 'Simulated'
                    : item.classification === 'ai-interpretation' ||
                        item.classification === 'strategic-hypothesis'
                      ? 'Model-generated interpretation'
                      : 'AI-generated'}
                </Badge>
                <Badge tone={item.status === 'unknown' ? 'amber' : 'neutral'}>
                  {item.classification} · {item.status}
                </Badge>
              </div>
              <h3>{item.title}</h3>
              <p className="analysis-statement">{item.statement}</p>
              <p className="analysis-confidence">
                <strong>Confidence: {item.confidence}.</strong> {item.confidenceRationale}
              </p>
              <div className="analysis-references">
                <span>Evidence references:</span>
                {item.evidenceIds.length ? (
                  item.evidenceIds.map((id) => (
                    <button
                      className="source-button"
                      key={id}
                      onClick={() => onInspect(id)}
                      aria-label={`Inspect ${id}`}
                    >
                      <BookOpen size={14} />
                      {id}
                    </button>
                  ))
                ) : (
                  <Badge tone="amber">None · Unknown</Badge>
                )}
              </div>
              {item.quotes.length > 0 && (
                <details className="analysis-detail">
                  <summary>Inspect literal supplied excerpt</summary>
                  {item.quotes.map((q) => (
                    <div key={q.evidenceId}>
                      <span className="eyebrow">{q.evidenceId} · UNTRUSTED TEXT</span>
                      <blockquote className="untrusted-quote">{q.text}</blockquote>
                    </div>
                  ))}
                </details>
              )}
              <details className="analysis-detail">
                <summary>Assumptions and known limitations</summary>
                <h4>Assumptions</h4>
                <ul>
                  {item.assumptions.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
                <h4>Known limitations</h4>
                <ul>
                  {item.limitations.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </details>
              {'validationStep' in item && (
                <div className="action-detail">
                  <span className="eyebrow">RECOMMENDED VALIDATION</span>
                  <p>{item.validationStep}</p>
                </div>
              )}
              {'discoveryQuestions' in item && (
                <div className="action-detail">
                  <h4>Where we win</h4>
                  <p>{item.whereWeWin}</p>
                  <h4>Where we may lose</h4>
                  <p>{item.whereWeMayLose}</p>
                  <h4>Suggested discovery</h4>
                  <ul>
                    {item.discoveryQuestions.map((q) => (
                      <li key={q}>{q}</li>
                    ))}
                  </ul>
                </div>
              )}
              {'action' in item && (
                <div className="action-detail">
                  <span className="eyebrow">TARGET AUDIENCE · USER CONTEXT</span>
                  <p>{item.targetAudience}</p>
                  <h4>Proposed action</h4>
                  <p>{item.action}</p>
                  <h4>Suggested experiment</h4>
                  <p>{item.experiment}</p>
                  <h4>Proposed success metric · Not an achieved result</h4>
                  <p>{item.successMetric}</p>
                </div>
              )}
            </Panel>
          ))}
        </div>
      )}
    </>
  );
}
