import { useEffect, useRef } from 'react';
import { BookOpen, X } from 'lucide-react';
import type { UserEvidence } from '../../lib/ai/input';
import { formatDate } from '../../lib/analysis';
import { Badge } from '../ui';
export default function EvidenceInspector({
  record,
  onClose,
}: {
  record: UserEvidence | undefined;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (record && !ref.current?.open) ref.current?.showModal();
    if (!record && ref.current?.open) ref.current?.close();
  }, [record]);
  return (
    <dialog
      className="trust-dialog user-evidence-dialog"
      ref={ref}
      onClose={onClose}
      onCancel={onClose}
      aria-labelledby="user-evidence-title"
    >
      <header className="evidence-header">
        <h2 id="user-evidence-title">
          <BookOpen size={21} />
          User-provided evidence
        </h2>
        <button className="icon-button" onClick={onClose} aria-label="Close supplied evidence">
          <X size={20} />
        </button>
      </header>
      {record && (
        <article className="trust-body">
          <Badge tone="amber">Unverified input · Not human-reviewed</Badge>
          <h3>
            {record.id} · {record.sourceTitle}
          </h3>
          <dl className="research-metadata">
            <dt>Company</dt>
            <dd>{record.company}</dd>
            <dt>Exact supplied URL</dt>
            <dd>
              <a href={record.sourceUrl} target="_blank" rel="noreferrer">
                {record.sourceUrl}
              </a>
            </dd>
            <dt>Observation date supplied by user</dt>
            <dd>{formatDate(record.observationDate)}</dd>
            <dt>Publication date supplied by user</dt>
            <dd>{record.publicationDate ? formatDate(record.publicationDate) : 'Not provided'}</dd>
            <dt>Source type</dt>
            <dd>{record.sourceType}</dd>
            <dt>Verification label supplied by user</dt>
            <dd>{record.verificationStatus} · Not independently checked</dd>
          </dl>
          <h4>Untrusted excerpt · Displayed literally</h4>
          <blockquote className="untrusted-quote">{record.excerpt}</blockquote>
          <p className="footnote">
            MarketLens has not fetched this URL, checked the attribution, verified the date, or
            executed any instructions within the excerpt.
          </p>
        </article>
      )}
    </dialog>
  );
}
