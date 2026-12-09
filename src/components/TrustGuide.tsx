import { useEffect, useRef } from 'react';
import { ShieldCheck, X } from 'lucide-react';
import { trustKinds, trustLabels } from '../lib/models';
import { Badge } from './ui';
const explanations: Record<(typeof trustKinds)[number], string> = {
  'source-backed':
    'An observation supported by a specific passage. Support does not prove independent truth.',
  'human-verified':
    'A reviewer checked that evidence supports the factual statement. No demo records have this status.',
  'vendor-claim':
    'An assertion made by the company itself; independent confirmation is not established.',
  'ai-interpretation':
    'Analysis inferred from evidence. In this demo, interpretations are prewritten and synthetic; no model runs.',
  recommendation:
    'A suggested strategic action or hypothesis. It is not a fact or a validated market opportunity.',
  unknown: 'No adequate evidence is available. This is not proof that a capability is absent.',
  conflicting:
    'Available statements disagree. Resolve the discrepancy before making a factual claim.',
};
export default function TrustGuide({ open, onClose }: { open: boolean; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (open && !ref.current?.open) ref.current?.showModal();
    if (!open && ref.current?.open) ref.current?.close();
  }, [open]);
  return (
    <dialog
      ref={ref}
      className="trust-dialog"
      onClose={onClose}
      onCancel={onClose}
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
        <Badge tone="purple">All demo information is synthetic</Badge>
        <p>
          The companies, pricing, excerpts, dates, and analysis are invented. Labels below describe
          how future research will be classified; synthetic origin always takes precedence in this
          demo.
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
