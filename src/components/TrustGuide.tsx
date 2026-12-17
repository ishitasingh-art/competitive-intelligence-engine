import { PUBLIC_PORTFOLIO } from '../lib/deployment';
import { useContext, useEffect, useRef } from 'react';
import { ShieldCheck, X } from 'lucide-react';
import { trustKinds, trustLabels } from '../lib/models';
import { SyntheticContext } from '../lib/project-context';
import { Badge } from './ui';
const explanations: Record<(typeof trustKinds)[number], string> = {
  'source-backed':
    'An observation supported by a specific passage. Support does not prove independent truth.',
  'human-verified':
    'A human reviewer checked the evidence and recorded review metadata. No current project records have this status.',
  'vendor-claim':
    'An assertion made by the company itself; independent confirmation is not established.',
  'ai-interpretation':
    'Analysis inferred from evidence. Synthetic interpretations are fictional; researched interpretations draw on cited vendor materials. No model runs inside the application.',
  recommendation:
    'A suggested strategic action or hypothesis. It is not a fact or a validated market opportunity.',
  unknown: 'No adequate evidence is available. This is not proof that a capability is absent.',
  conflicting:
    'Available statements disagree. Resolve the discrepancy before making a factual claim.',
};
export default function TrustGuide({
  open,
  onClose,
  simulation = false,
  returnFocusTo,
}: {
  open: boolean;
  onClose: () => void;
  simulation?: boolean;
  returnFocusTo?: HTMLElement | null;
}) {
  const synthetic = useContext(SyntheticContext);
  const ref = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  useEffect(() => {
    if (open && !ref.current?.open) {
      opener.current =
        returnFocusTo ??
        (document.activeElement instanceof HTMLElement ? document.activeElement : null);
      ref.current?.showModal();
    }
    if (!open && ref.current?.open) {
      ref.current.close();
      const target = opener.current;
      if (
        target?.isConnected &&
        target.getClientRects().length &&
        getComputedStyle(target).visibility !== 'hidden'
      )
        target.focus({ preventScroll: true });
      else document.getElementById('main-content')?.focus({ preventScroll: true });
    }
  }, [open, returnFocusTo]);
  return (
    <dialog
      ref={ref}
      className="trust-dialog"
      onClose={onClose}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      aria-labelledby="trust-title"
    >
      <header className="evidence-header">
        <h2 id="trust-title">
          <ShieldCheck size={22} /> How to read this workspace
        </h2>
        <button className="icon-button" onClick={onClose} aria-label="Close trust guide">
          <X size={21} />
        </button>
      </header>
      <div className="trust-body">
        <Badge tone="purple">
          {simulation
            ? 'Untrusted input · No automatic verification'
            : synthetic
              ? 'All demo information is synthetic'
              : 'Public-source research · No human verification'}
        </Badge>
        <p>
          {simulation
            ? PUBLIC_PORTFOLIO
              ? 'This public demo uses free fixed local rules. Live AI is unavailable and no backend is deployed. No sources are collected or facts verified. Supplied input is never automatically human-verified. Browser draft storage is not encrypted private storage.'
              : 'Free simulation applies fixed local rules. AI mode requires a configured, explicitly approved server and sends supplied evidence to OpenAI. Neither mode collects websites or verifies facts. Model interpretations remain hypotheses; user input is never automatically human-verified. Browser draft storage is not encrypted private storage.'
            : synthetic
              ? 'The companies, pricing, excerpts, dates, and analysis are invented. Synthetic origin always takes precedence in this demo.'
              : 'This independent case study uses selected public vendor sources. Source-reviewed means the coding assistant reviewed the text; no human has verified these records. Vendor statements are not independently tested facts. Strategy is interpretation, not established market demand.'}
        </p>
        {trustKinds.map((kind) => (
          <div className="trust-row" key={kind}>
            <h3>{trustLabels[kind]}</h3>
            <p>{explanations[kind]}</p>
          </div>
        ))}
        <div className="trust-row">
          <h3>Completeness, confidence, and coordinates</h3>
          <p>
            Completeness counts supported benchmark fields, not independently verified facts.
            Confidence is a qualitative editorial judgment with a visible rationale. Positioning-map
            coordinates are illustrative judgments, not measured scores.
          </p>
        </div>
        <p className="footnote">
          Live research is disabled. No credentials, tracking, external AI requests, or scraping are
          used.
        </p>
      </div>
    </dialog>
  );
}
