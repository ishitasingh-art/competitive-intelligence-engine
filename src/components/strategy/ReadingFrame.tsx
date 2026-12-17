import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { BookOpen, Minimize2 } from 'lucide-react';

export default function ReadingFrame({ title, children }: { title: string; children: ReactNode }) {
  const [reading, setReading] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const exitReading = useCallback(() => {
    setReading(false);
    requestAnimationFrame(() => {
      toggle.current?.focus();
      toggle.current?.scrollIntoView({ block: 'nearest' });
    });
  }, []);
  useEffect(() => {
    if (!reading) return;
    const escape = (event: KeyboardEvent) => {
      if (
        event.key !== 'Escape' ||
        event.defaultPrevented ||
        event.target instanceof HTMLSelectElement ||
        document.querySelector('dialog[open]')
      )
        return;
      event.preventDefault();
      exitReading();
    };
    document.addEventListener('keydown', escape);
    return () => document.removeEventListener('keydown', escape);
  }, [reading, exitReading]);
  return (
    <section className="reading-frame" data-reading={reading} aria-label={title}>
      <div className="reading-toolbar">
        <span>
          {title}
          <small>
            {reading
              ? 'Reading mode · Escape to exit'
              : 'Explore a strategy. Inspect its evidence.'}
          </small>
        </span>
        <button
          ref={toggle}
          className="button button-secondary"
          aria-pressed={reading}
          onClick={() => (reading ? exitReading() : setReading(true))}
        >
          {reading ? <Minimize2 size={16} /> : <BookOpen size={16} />}
          {reading ? 'Exit reading mode' : 'Enter reading mode'}
        </button>
      </div>
      {children}
      {reading && (
        <div className="reading-end-controls">
          <span>End of this reading view · Escape also exits</span>
          <button className="button button-secondary" onClick={exitReading}>
            Finish reading
          </button>
        </div>
      )}
    </section>
  );
}
