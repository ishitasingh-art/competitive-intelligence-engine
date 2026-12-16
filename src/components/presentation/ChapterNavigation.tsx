import type { KeyboardEvent } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';

import { chapters } from './chapters';

export default function ChapterNavigation({
  chapter,
  onChange,
}: {
  chapter: number;
  onChange: (chapter: number) => void;
}) {
  function navigateKey(event: KeyboardEvent<HTMLOListElement>) {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    const target = (
      {
        ArrowRight: Math.min(chapter + 1, chapters.length - 1),
        ArrowLeft: Math.max(chapter - 1, 0),
        Home: 0,
        End: chapters.length - 1,
      } as Record<string, number>
    )[event.key];
    if (target === undefined) return;
    event.preventDefault();
    onChange(target);
  }
  return (
    <nav className="presentation-navigation" aria-label="Presentation chapters">
      <div className="presentation-pacing">
        <div aria-live="polite" aria-atomic="true">
          <strong>
            Chapter {chapter + 1} of {chapters.length}
          </strong>
          <span>Narrative position · Not research completion</span>
        </div>
        <div className="presentation-arrows">
          <button
            disabled={chapter === 0}
            onClick={() => onChange(chapter - 1)}
            aria-label="Previous chapter"
          >
            <ArrowLeft size={18} /> Previous
          </button>
          <button
            disabled={chapter === chapters.length - 1}
            onClick={() => onChange(chapter + 1)}
            aria-label="Next chapter"
          >
            Next <ArrowRight size={18} />
          </button>
        </div>
      </div>
      <ol className="presentation-chapters" onKeyDown={navigateKey}>
        {chapters.map((title, index) => (
          <li key={title}>
            <button
              aria-current={chapter === index ? 'step' : undefined}
              onClick={() => onChange(index)}
              aria-controls="presentation-chapter"
            >
              <span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
              {title}
            </button>
          </li>
        ))}
      </ol>
      <label className="presentation-compact-chapters">
        Jump to chapter
        <select
          aria-label="Jump to chapter"
          value={chapter}
          onChange={(e) => onChange(Number(e.target.value))}
        >
          {chapters.map((title, index) => (
            <option key={title} value={index}>
              {index + 1}. {title}
            </option>
          ))}
        </select>
      </label>
    </nav>
  );
}
