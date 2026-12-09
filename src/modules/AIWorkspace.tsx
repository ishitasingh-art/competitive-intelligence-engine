import { useEffect, useRef, useState } from 'react';
import { PUBLIC_PORTFOLIO } from '../lib/deployment';
import { restrictDraftToSimulation } from '../lib/ai/public-draft';
import { ArrowDownToLine, ArrowLeft, BookOpen, FlaskConical } from 'lucide-react';
import {
  validateRequest,
  validationMessage,
  projectCompanies,
  type UserEvidence,
} from '../lib/ai/input';
import { DeterministicMockProvider, runAnalysis } from '../lib/ai/provider';
import { blankDraft, readLocalDraft, saveLocalDraft, type WorkspaceDraft } from '../lib/ai/draft';
import { runRemoteAnalysis } from '@marketlens/analysis-client';
import type { BackendStatus } from '../lib/ai/live-contract';
import DraftTools from '../components/ai/DraftTools';
import AnalysisMode from '../components/ai/AnalysisMode';
import { downloadText, exportAnalysisJson, exportAnalysisMarkdown } from '../lib/ai/export';
import { Badge, Panel } from '../components/ui';
import ProjectForm from '../components/ai/ProjectForm';
import EvidenceInput from '../components/ai/EvidenceInput';
import EvidenceInspector from '../components/ai/EvidenceInspector';
import AnalysisResults from '../components/ai/AnalysisResults';
export default function AIWorkspace({ active }: { active: boolean }) {
  const [initial] = useState(() => {
    const loaded = readLocalDraft();
    return { ...loaded, draft: restrictDraftToSimulation(loaded.draft, PUBLIC_PORTFOLIO) };
  });
  const [draft, setDraftState] = useState(initial.draft);
  const draftRef = useRef(draft);
  const storageBlocked = useRef(Boolean(initial.error));
  const [storageError, setStorageError] = useState(initial.error);
  const { project, evidence, result, step, mode } = draft;
  const [backend, setBackend] = useState<BackendStatus | null>(null);
  const [consent, setConsent] = useState(false);
  const [receipt, setReceipt] = useState<{
    inputTokens: number;
    outputTokens: number;
    accountedUsd: number;
  } | null>(null);
  const live = !PUBLIC_PORTFOLIO && mode === 'ai-generated';
  const canRun = !live || (consent && backend?.available === true && evidence.length > 0);
  function updateDraft(patch: Partial<WorkspaceDraft>, force = false) {
    const next = restrictDraftToSimulation({ ...draftRef.current, ...patch }, PUBLIC_PORTFOLIO);
    draftRef.current = next;
    setDraftState(next);
    if (force) storageBlocked.current = false;
    if (!storageBlocked.current) setStorageError(saveLocalDraft(next));
  }
  function setStep(step: number) {
    updateDraft({ step });
  }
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
    updateDraft({ evidence: records, result: null });
    setReceipt(null);
    setError('');
    setNotice('Evidence changed. Previous analysis was cleared.');
  }
  async function analyze() {
    if (!project || running || !canRun) return;
    updateDraft({ step: 2, result: null });
    setReceipt(null);
    setRunning(true);
    setError('');
    setNotice('');
    const abort = new AbortController();
    controller.current = abort;
    try {
      // UI-only yield lets loading/cancellation paint. The provider itself has no timer or clock.
      await new Promise((resolve) => window.setTimeout(resolve, 120));
      const request = { schemaVersion: 1, project, evidence };
      if (live) {
        const response = await runRemoteAnalysis(request, abort.signal);
        updateDraft({ result: response.result });
        setReceipt(response.usage);
        setNotice(
          'AI analysis complete. Model interpretations and supplied evidence remain unverified.',
        );
      } else {
        const output = await runAnalysis(new DeterministicMockProvider(), request, {
          signal: abort.signal,
        });
        updateDraft({ result: output });
        setNotice('Simulated analysis complete. No AI model ran and no facts were verified.');
      }
    } catch (error) {
      if (abort.signal.aborted)
        setNotice(
          live
            ? 'AI request stopped. Provider cancellation is best effort; usage reservations may remain. Check backend usage before retrying.'
            : 'Simulation cancelled. You can edit evidence or run again.',
        );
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
        `marketlens-${result.mode === 'simulated' ? 'simulated' : 'ai'}-analysis.${format}`,
        format === 'md'
          ? exportAnalysisMarkdown(request, result)
          : exportAnalysisJson(request, result),
        format === 'md' ? 'text/markdown;charset=utf-8' : 'application/json',
      );
      setNotice(
        `${result.mode === 'simulated' ? 'Simulated' : 'AI-generated'} ${format === 'md' ? 'Markdown' : 'JSON'} report downloaded. It contains untrusted supplied evidence; review before sharing.`,
      );
      setError('');
    } catch (error) {
      setError(validationMessage(error));
    }
  }
  function reset() {
    controller.current?.abort();
    updateDraft(blankDraft(), true);
    setReceipt(null);
    setConsent(false);
    setInspect(null);
    setStep(0);
    setDiscard(false);
    setError('');
    setNotice(
      'Current draft cleared and removed from this browser. Downloaded copies are not deleted.',
    );
  }
  return (
    <div hidden={!active} className="ai-workspace">
      <div className="workflow-intro">
        <FlaskConical size={22} />
        <div>
          <h2 ref={heading} tabIndex={-1}>
            Your evidence. Transparent analysis.
          </h2>
          <p>
            {PUBLIC_PORTFOLIO
              ? 'Create a project, supply public or labelled synthetic excerpts, and explore a free local simulation. Live AI is unavailable in this public demo.'
              : 'Create a project, supply public or labelled synthetic excerpts, and choose local simulation or a configured AI backend.'}{' '}
            Your created project is saved in this browser. Do not enter confidential information;
            browser storage is not encrypted private storage.
          </p>
        </div>
        <Badge tone="purple">{live ? 'AI MODE · Backend required' : 'SIMULATED · No API'}</Badge>
      </div>
      <DraftTools
        draft={draft}
        storageError={storageError}
        disabled={running}
        onImport={(next) => {
          updateDraft(next, true);
          setInspect(null);
          setReceipt(null);
          setError('');
          setNotice(
            PUBLIC_PORTFOLIO &&
              (next.mode === 'ai-generated' || next.result?.mode === 'ai-generated')
              ? 'Complete draft restored in simulation mode. Imported AI output was cleared; supplied evidence is preserved. No provider call was made.'
              : 'Complete draft restored. Imported results remain untrusted; no provider call was made.',
          );
        }}
        onDelete={reset}
      />
      {storageError && (
        <p className="form-error" role="alert">
          {storageError}
        </p>
      )}
      <AnalysisMode
        mode={mode}
        onMode={(mode) => {
          updateDraft({ mode, result: null });
          setReceipt(null);
          setError('');
          setNotice('Analysis mode changed. Run again to generate a result in this mode.');
        }}
        disabled={running}
        status={backend}
        onStatus={setBackend}
        consent={consent}
        onConsent={setConsent}
      />
      <nav className="workflow-steps" aria-label="Research workflow steps">
        {[
          '1. Create project',
          '2. Add & review evidence',
          live ? '3. AI-powered analysis' : '3. Simulated analysis',
        ].map((label, index) => (
          <button
            key={label}
            aria-current={step === index ? 'step' : undefined}
            disabled={running || (index > 0 && !project)}
            onClick={() => setStep(index)}
          >
            {label}
          </button>
        ))}
      </nav>
      {notice && (
        <p className="form-notice" role="status">
          {notice}
        </p>
      )}
      {error && (
        <div className="form-error" role="alert">
          <strong>Analysis could not complete</strong>
          <pre>{error}</pre>
          <p>
            {live
              ? 'No automatic retry was made. Check usage before starting another paid request.'
              : 'No external provider was contacted. Review the input and try again.'}
          </p>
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
                This clears the current project, {evidence.length} evidence record(s), and output
                from this browser, including the locally saved draft.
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
              updateDraft({ project: p, step: 1, evidence: [], result: null });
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
          runLabel={live ? 'Run AI-powered analysis' : 'Run simulated analysis'}
          runDisabled={!canRun}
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
                {result?.mode === 'ai-generated'
                  ? 'Export AI Markdown'
                  : 'Export simulated Markdown'}
              </button>
              <button
                className="button button-secondary"
                disabled={!result || running}
                onClick={() => exportResult('json')}
              >
                {result?.mode === 'ai-generated' ? 'Export AI JSON' : 'Export simulated JSON'}
              </button>
              <button
                className="button button-primary"
                disabled={running || !canRun}
                onClick={analyze}
              >
                {live
                  ? 'Run AI-powered analysis'
                  : result
                    ? 'Run simulation again'
                    : 'Run simulated analysis'}
              </button>
            </div>
          </div>
          {running ? (
            <Panel>
              <div className="inline-empty" role="status">
                <span className="loading-spinner" />
                <h2>{live ? 'Running AI-powered analysis…' : 'Running local simulation…'}</h2>
                <p>
                  {live
                    ? 'The server reserves budget, counts input tokens, calls the model and validates evidence references. Cancellation may not prevent provider charges.'
                    : 'Validating inputs, applying fixed rules, and checking references. No network or model calls.'}
                </p>
                <button
                  className="button button-secondary"
                  onClick={() => controller.current?.abort()}
                >
                  {live ? 'Stop AI request' : 'Cancel simulation'}
                </button>
              </div>
            </Panel>
          ) : result ? (
            <>
              {receipt && (
                <p className="form-notice" role="status">
                  Last run: {receipt.inputTokens.toLocaleString()} input tokens ·{' '}
                  {receipt.outputTokens.toLocaleString()} output tokens · $
                  {receipt.accountedUsd.toFixed(6)} conservatively accounted. Check backend usage
                  for current totals.
                </p>
              )}
              <AnalysisResults
                result={result}
                evidenceCount={evidence.length}
                onInspect={setInspect}
              />
            </>
          ) : (
            <Panel>
              <div className="inline-empty">
                <BookOpen size={26} />
                <h2>{live ? 'No AI result yet' : 'No simulation result yet'}</h2>
                <p>
                  {live
                    ? 'Check backend availability and consent before running AI analysis. Add evidence first. Live calls remain disabled until the owner explicitly approves activation.'
                    : 'Run the mock provider to inspect outputs. Empty evidence yields explicit unknown states.'}
                </p>
              </div>
            </Panel>
          )}
        </>
      )}
      <details className="workspace-guidance">
        <summary>Evidence, analysis and storage limits</summary>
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
            Editing or deleting evidence clears previous output. The current draft is saved locally
            and restored on refresh when browser storage is available. Complete draft JSON supports
            backup and restoration. Local storage is not encrypted; clearing browser data deletes
            the saved draft.
          </li>
          <li>
            Exports include your supplied text. Review them before sharing.{' '}
            {PUBLIC_PORTFOLIO
              ? 'Live AI is unavailable in this public demo; processing is local simulation only.'
              : 'Live requests require a configured, explicitly approved server; simulation remains free. No paid service is activated by this release.'}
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
