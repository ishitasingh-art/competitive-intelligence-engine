import { useContext } from 'react';
import { SyntheticContext } from '../lib/project-context';
import type { ReactNode } from 'react';
import { ArrowUpRight, BookOpen, ChevronRight, CircleHelp } from 'lucide-react';
import type { Competitor } from '../lib/models';

export function Badge({
  children,
  tone = 'neutral',
}: {
  children: ReactNode;
  tone?: 'neutral' | 'purple' | 'green' | 'amber' | 'rose';
}) {
  return <span className={`badge badge-${tone}`}>{children}</span>;
}
export function SyntheticLabel({ compact = false }: { compact?: boolean }) {
  return <Badge tone="purple">{compact ? 'Synthetic' : 'Synthetic demo data'}</Badge>;
}
export function CompanyMark({ company, small = false }: { company: Competitor; small?: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`company-mark mark-${company.color} ${small ? 'mark-small' : ''}`}
    >
      {company.initials}
    </span>
  );
}
export function Sources({
  ids,
  onOpen,
  label,
}: {
  ids: string[];
  onOpen: (ids: string[]) => void;
  label?: string;
}) {
  const synthetic = useContext(SyntheticContext);
  if (!ids.length)
    return (
      <span className="no-source">
        <CircleHelp size={13} /> No supporting evidence
      </span>
    );
  return (
    <button
      className="source-button"
      onClick={() => onOpen(ids)}
      aria-label={label || `View ${ids.length} ${synthetic ? 'demo ' : ''}evidence references`}
    >
      <BookOpen size={14} />
      <span>{label || `${ids.length} ${synthetic ? 'demo ' : ''}sources`}</span>
      <ArrowUpRight size={13} />
    </button>
  );
}
export function SectionTitle({
  eyebrow,
  title,
  children,
  action,
}: {
  eyebrow?: string;
  title: string;
  children?: ReactNode;
  action?: ReactNode;
}) {
  return (
    <div className="section-heading">
      <div>
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <h2>{title}</h2>
        {children && <p>{children}</p>}
      </div>
      {action}
    </div>
  );
}
export function Panel({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <section className={`panel ${className}`}>{children}</section>;
}
export function Progress({ value, label }: { value: number; label: string }) {
  return (
    <div
      className="progress-track"
      role="progressbar"
      aria-label={label}
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <span style={{ width: `${value}%` }} />
    </div>
  );
}
export function TextLink({ children, onClick }: { children: ReactNode; onClick: () => void }) {
  return (
    <button className="text-link" onClick={onClick}>
      {children}
      <ChevronRight size={15} />
    </button>
  );
}
