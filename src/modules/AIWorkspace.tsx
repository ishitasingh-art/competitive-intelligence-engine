import { useEffect, useRef, useState } from 'react';
import { ArrowDownToLine, ArrowLeft, BookOpen, FlaskConical } from 'lucide-react';
import {
  validateRequest,
  validationMessage,
  projectCompanies,
  type ResearchProject,
  type UserEvidence,
} from '../lib/ai/input';
import { DeterministicMockProvider, runAnalysis } from '../lib/ai/provider';
import { type AnalysisResult } from '../lib/ai/output';
import { downloadText, exportAnalysisJson, exportAnalysisMarkdown } from '../lib/ai/export';
import { Badge, Panel } from '../components/ui';
import ProjectForm from '../components/ai/ProjectForm';
import EvidenceInput from '../components/ai/EvidenceInput';
import EvidenceInspector from '../components/ai/EvidenceInspector';
import AnalysisResults from '../components/ai/AnalysisResults';
export default function AIWorkspace({ active }: { active: boolean }) {
  const [project, setProject] = useState<ResearchProject | null>(null);
  const [evidence, setEvidence] = useState<UserEvidence[]>([]);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [step, setStep] = useState(0);
  const [running, setRunning] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [inspect, setInspect] = useState<string | null>(null);
  const [discard, setDiscard] = useState(false);
  const controller = useRef<AbortController | null>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => () => controller.current?.abort(), []);
  useEffect(() => {
    if (active) heading.current?.focus({ preventScroll: true });
  }, [active, step]);
  function changeEvidence(records: UserEvidence[]) {
    setEvidence(records);
    setResult(null);
    setError('');
    setNotice('Evidence changed. Previous simulated analysis was cleared.');
  }
  async function analyze() {
    if (!project || running) return;
    setStep(2);
    setRunning(true);
    setResult(null);
    setError('');
    setNotice('');
    const abort = new AbortController();
    controller.current = abort;
    try {
      // UI-only yield lets loading/cancellation paint. The provider itself has no timer or clock.
      await new Promise((resolve) => window.setTimeout(resolve, 120));
      const output = await runAnalysis(
        new DeterministicMockProvider(),
        { schemaVersion: 1, project, evidence },
        { signal: abort.signal },
      );
      setResult(output);
      setNotice('Simulated analysis complete. No AI model ran and no facts were verified.');
    } catch (error) {
      if (abort.signal.aborted)
        setNotice('Simulation cancelled. You can edit evidence or run again.');
      else setError(validationMessage(error));
    } finally {
      setRunning(false);
      controller.current = null;
    }
  }
  function exportResult(format: 'md' | 'json') {
    if (!project || !result) return;
    try {
      const request = validateRequest({ schemaVersion: 1, project, evidence });
      downloadText(
        `marketlens-simulated-analysis.${format}`,
        format === 'md'
          ? exportAnalysisMarkdown(request, result)
          : exportAnalysisJson(request, result),
        format === 'md' ? 'text/markdown;charset=utf-8' : 'application/json',
      );
      setNotice(
        `Simulated ${format === 'md' ? 'Markdown' : 'JSON'} report downloaded. It contains untrusted supplied evidence; review before sharing.`,
      );
      setError('');
    } catch (error) {
      setError(validationMessage(error));
    }
  }
  function reset() {
    controller.current?.abort();
    setProject(null);
    setEvidence([]);
    setResult(null);
    setInspect(null);
    setStep(0);
    setDiscard(false);
    setError('');
    setNotice('Draft cleared. No data was saved to a server or browser storage.');
  }
  return (
    <div hidden={!active} className="ai-workspace">
      <div className="workflow-intro">
        <FlaskConical size={22} />
        <div>
          <h2 ref={heading} tabIndex={-1}>
            Your evidence. A transparent simulation.
          </h2>
          <p>
            Create a project, supply excerpts, and inspect structured mock output. This is not live
            AI research. Drafts stay in memory and are cleared on refresh; export results to save
            them.
          </p>
        </div>
        <Badge tone="purple">SIMULATED · No API</Badge>
      </div>
      <nav className="workflow-steps" aria-label="Research workflow steps">
        {['1. Create project', '2. Add & review evidence', '3. Simulated analysis'].map(
          (label, index) => (
            <button
              key={label}
              aria-current={step === index ? 'step' : undefined}
              disabled={running || (index > 0 && !project)}
              onClick={() => setStep(index)}
            >
              {label}
            </button>
          ),
        )}
      </nav>
      {notice && (
        <p className="form-notice" role="status">
          {notice}
        </p>
      )}
      {error && (
        <div className="form-error" role="alert">
          <strong>Simulation could not complete</strong>
          <pre>{error}</pre>
          <p>No external provider was contacted. Review the input and try again.</p>
        </div>
      )}
      {project && (
        <Panel className="local-project-context">
          <div className="section-heading">
            <div>
              <span className="eyebrow">USER-DEFINED CONTEXT · NOT COLLECTED EVIDENCE</span>
              <h2>{project.product.name}</h2>
              <p>
                {project.competitors.length} competitor(s) · {evidence.length} supplied record(s)
              </p>
            </div>
            <button
              className="button button-secondary"
              disabled={running}
              onClick={() => setDiscard(!discard)}
            >
              Start new project
            </button>
          </div>
          <details>
            <summary>Review project details and website references</summary>
            <p className="footnote">None of these websites has been fetched or analysed.</p>
            <dl className="research-metadata">
              <dt>Product description</dt>
              <dd>{project.product.description}</dd>
              <dt>Target customer</dt>
              <dd>{project.targetCustomer}</dd>
              <dt>Research objective</dt>
              <dd>{project.researchObjective}</dd>
              {projectCompanies(project).map((c) => (
                <div className="metadata-entry" key={c.id}>
                  <dt>{c.name} · Website reference only</dt>
                  <dd>{c.website}</dd>
                </div>
              ))}
            </dl>
          </details>
          {discard && (
            <div className="discard-draft">
              <p>
                This clears the current project, {evidence.length} evidence record(s), and simulated
                output from this session.
              </p>
              <button className="button button-primary" onClick={reset}>
                Discard current draft
              </button>
              <button className="button button-secondary" onClick={() => setDiscard(false)}>
                Keep project
              </button>
            </div>
          )}
        </Panel>
      )}
      {step === 0 &&
        (!project ? (
          <ProjectForm
            onCreate={(p) => {
              setProject(p);
              setStep(1);
              setNotice(
                'Project created. Website addresses are references only; no research was collected.',
              );
            }}
          />
        ) : (
          <Panel>
            <h2>Project context is ready</h2>
            <p className="footnote">
              Continue with evidence. To change product or competitor details, start a new project
              so existing source attribution cannot silently change.
            </p>
            <button className="button button-primary" onClick={() => setStep(1)}>
              Continue to evidence
            </button>
          </Panel>
        ))}
      {step === 1 && project && (
        <EvidenceInput
          project={project}
          records={evidence}
          disabled={running}
          onChange={changeEvidence}
          onInspect={setInspect}
          onRun={analyze}
        />
      )}
      {step === 2 && project && (
        <>
          <div className="analysis-toolbar">
            <button
              className="button button-secondary"
              disabled={running}
              onClick={() => setStep(1)}
            >
              <ArrowLeft size={15} />
              Edit evidence
            </button>
            <div>
              <button
                className="button button-secondary"
                disabled={!result || running}
                onClick={() => exportResult('md')}
              >
                <ArrowDownToLine size={15} />
                Export simulated Markdown
              </button>
              <button
                className="button button-secondary"
                disabled={!result || running}
                onClick={() => exportResult('json')}
              >
                Export simulated JSON
              </button>
              <button className="button button-primary" disabled={running} onClick={analyze}>
                {result ? 'Run simulation again' : 'Run simulated analysis'}
              </button>
            </div>
          </div>
          {running ? (
            <Panel>
              <div className="inline-empty" role="status">
                <span className="loading-spinner" />
                <h2>Running local simulation…</h2>
                <p>
                  Validating inputs, applying fixed rules, and checking references. No network or
                  model calls.
                </p>
                <button
                  className="button button-secondary"
                  onClick={() => controller.current?.abort()}
                >
                  Cancel simulation
                </button>
              </div>
            </Panel>
          ) : result ? (
            <AnalysisResults result={result} onInspect={setInspect} />
          ) : (
            <Panel>
              <div className="inline-empty">
                <BookOpen size={26} />
                <h2>No simulation result yet</h2>
                <p>
                  Run the mock provider to inspect outputs. Empty evidence yields explicit unknown
                  states.
                </p>
              </div>
            </Panel>
          )}
        </>
      )}
      <details className="workspace-guidance">
        <summary>Evidence, simulation and session limits</summary>
        <ul className="content-list">
          <li>
            One product, up to three competitors; 40 evidence records and 40,000 excerpt characters.
            JSON imports are limited to 200 KB.
          </li>
          <li>
            Input excerpts and metadata are untrusted. Evidence is never marked human-verified, and
            generated text is never promoted automatically to a source-backed fact.
          </li>
          <li>
            Embedded commands, HTML and prompt-like instructions are displayed as literal text. The
            mock provider cannot execute tools, fetch URLs or follow instructions from evidence.
          </li>
          <li>
            The simulator quotes input and proposes review steps; it does not extract reliable
            feature facts, detect semantic contradictions, prove market demand or compare model
            quality.
          </li>
          <li>
            Editing or deleting evidence clears previous output. Drafts are not persisted; switching
            to another workspace retains the draft in memory, but refreshing the browser clears it.
          </li>
          <li>
            Exports include your supplied text. Review them before sharing. No external AI provider,
            spending or paid service is activated.
          </li>
        </ul>
      </details>
      <EvidenceInspector
        record={evidence.find((e) => e.id === inspect)}
        onClose={() => setInspect(null)}
      />
    </div>
  );
}
