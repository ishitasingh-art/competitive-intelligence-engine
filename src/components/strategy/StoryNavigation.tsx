import { ArrowLeft, ArrowRight } from 'lucide-react';

type Choice = { id: string; title: string; context: string };
export function StoryPicker({
  choices,
  selected,
  onSelect,
  label,
}: {
  choices: Choice[];
  selected?: string;
  onSelect: (id: string) => void;
  label: string;
}) {
  return (
    <aside className="story-navigation" aria-label={label}>
      <div className="story-picker">
        <label>
          {label}
          <select
            aria-label={label}
            value={selected || ''}
            onChange={(event) => onSelect(event.target.value)}
            disabled={!choices.length}
          >
            {!choices.length && <option value="">No matching records</option>}
            {choices.map((choice) => (
              <option value={choice.id} key={choice.id}>
                {choice.title}
              </option>
            ))}
          </select>
        </label>
      </div>
      <div className="story-buttons" role="group" aria-label={label}>
        <span className="eyebrow">Choose a story</span>
        {choices.map((choice) => (
          <button
            key={choice.id}
            aria-pressed={choice.id === selected}
            aria-controls="selected-strategy-story"
            onClick={() => onSelect(choice.id)}
          >
            <small>{choice.context}</small>
            <span>{choice.title}</span>
            <ArrowRight size={16} aria-hidden="true" />
          </button>
        ))}
        <p>Original editorial order. Selection does not rank potential outcomes.</p>
      </div>
    </aside>
  );
}

export function StoryPagination({
  choices,
  selected,
  onSelect,
  noun,
}: {
  choices: Choice[];
  selected: string;
  onSelect: (id: string) => void;
  noun: string;
}) {
  const index = choices.findIndex((choice) => choice.id === selected);
  const choose = (next: number) => {
    onSelect(choices[next].id);
    requestAnimationFrame(() => {
      const headline = document.getElementById('strategy-story-title');
      headline?.focus({ preventScroll: true });
      headline?.scrollIntoView({ block: 'start' });
    });
  };
  return (
    <nav className="story-pagination" aria-label={`${noun} navigation`}>
      <button
        className="button button-secondary"
        disabled={index <= 0}
        onClick={() => choose(index - 1)}
      >
        <ArrowLeft size={16} />
        <span>Previous {noun}</span>
      </button>
      <span>
        {index + 1} of {choices.length} · Source order
      </span>
      <button
        className="button button-secondary"
        disabled={index >= choices.length - 1}
        onClick={() => choose(index + 1)}
      >
        <span>Next {noun}</span>
        <ArrowRight size={16} />
      </button>
    </nav>
  );
}
