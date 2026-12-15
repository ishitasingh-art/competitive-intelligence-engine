import { useEffect, useRef, useState, type ReactNode } from 'react';
import { BookOpen, Minimize2 } from 'lucide-react';

export default function ReadingFrame({ title, children }: { title: string; children: ReactNode }) {
  const [reading, setReading] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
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
      setReading(false);
      toggle.current?.focus({ preventScroll: true });
    };
    document.addEventListener('keydown', escape);
    return () => document.removeEventListener('keydown', escape);
  }, [reading]);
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
          onClick={() => setReading(!reading)}
        >
          {reading ? <Minimize2 size={16} /> : <BookOpen size={16} />}
          {reading ? 'Exit reading mode' : 'Enter reading mode'}
        </button>
      </div>
      {children}
    </section>
  );
}
