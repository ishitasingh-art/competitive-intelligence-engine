import { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { projectInputSchema, validationMessage, type ResearchProject } from '../../lib/ai/input';
import { Panel } from '../ui';
export default function ProjectForm({
  onCreate,
}: {
  onCreate: (project: ResearchProject) => void;
}) {
  const [draft, setDraft] = useState<ResearchProject>({
    product: { name: '', website: '', description: '' },
    competitors: [],
    targetCustomer: '',
    researchObjective: '',
  });
  const [error, setError] = useState('');
  return (
    <Panel>
      <form
        className="research-form"
        noValidate
        onSubmit={(event) => {
          event.preventDefault();
          try {
            onCreate(projectInputSchema.parse(draft));
            setError('');
          } catch (error) {
            setError(validationMessage(error));
          }
        }}
      >
        <div>
          <h2>Define the research project</h2>
          <p className="footnote">
            One primary product and up to three competitors. Every website is a reference address
            only; entering it never collects or analyses its content.
          </p>
        </div>
        {error && (
          <div className="form-error" role="alert">
            <strong>Check your project details</strong>
            <pre>{error}</pre>
          </div>
        )}
        <div className="form-grid">
          <label>
            Product name
            <input
              required
              maxLength={80}
              value={draft.product.name}
              onChange={(e) =>
                setDraft({ ...draft, product: { ...draft.product, name: e.target.value } })
              }
            />
          </label>
          <label>
            Product website
            <input
              required
              type="url"
              maxLength={2048}
              placeholder="https://…"
              value={draft.product.website}
              onChange={(e) =>
                setDraft({ ...draft, product: { ...draft.product, website: e.target.value } })
              }
            />
          </label>
        </div>
        <label>
          Product description
          <textarea
            required
            maxLength={2000}
            rows={3}
            value={draft.product.description}
            onChange={(e) =>
              setDraft({ ...draft, product: { ...draft.product, description: e.target.value } })
            }
          />
          <span>User-defined context, not an evidence-backed product claim.</span>
        </label>
        <div className="inline-heading">
          <h3>Competitors ({draft.competitors.length}/3)</h3>
          <button
            type="button"
            className="button button-secondary"
            disabled={draft.competitors.length >= 3}
            onClick={() =>
              setDraft({ ...draft, competitors: [...draft.competitors, { name: '', website: '' }] })
            }
          >
            <Plus size={14} /> Add competitor
          </button>
        </div>
        {draft.competitors.map((company, index) => (
          <fieldset key={index} className="competitor-input">
            <legend>Competitor {index + 1}</legend>
            <div className="form-grid">
              <label>
                Competitor {index + 1} name
                <input
                  required
                  maxLength={80}
                  value={company.name}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      competitors: draft.competitors.map((c, i) =>
                        i === index ? { ...c, name: e.target.value } : c,
                      ),
                    })
                  }
                />
              </label>
              <label>
                Competitor {index + 1} website
                <input
                  required
                  type="url"
                  maxLength={2048}
                  placeholder="https://…"
                  value={company.website}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      competitors: draft.competitors.map((c, i) =>
                        i === index ? { ...c, website: e.target.value } : c,
                      ),
                    })
                  }
                />
              </label>
            </div>
            <button
              type="button"
              className="text-link"
              onClick={() =>
                setDraft({ ...draft, competitors: draft.competitors.filter((_, i) => i !== index) })
              }
            >
              <Trash2 size={14} />
              Remove competitor {index + 1}
            </button>
          </fieldset>
        ))}
        <div className="form-grid">
          <label>
            Target customer
            <textarea
              required
              maxLength={500}
              rows={3}
              value={draft.targetCustomer}
              onChange={(e) => setDraft({ ...draft, targetCustomer: e.target.value })}
            />
          </label>
          <label>
            Research objective
            <textarea
              required
              maxLength={1000}
              rows={3}
              value={draft.researchObjective}
              onChange={(e) => setDraft({ ...draft, researchObjective: e.target.value })}
            />
          </label>
        </div>
        <div className="form-actions">
          <button className="button button-primary" type="submit">
            Create research project
          </button>
          <span className="muted">No URL will be fetched. No account or API key is needed.</span>
        </div>
      </form>
    </Panel>
  );
}
