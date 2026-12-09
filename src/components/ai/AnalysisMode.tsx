import { useState } from 'react';
import { PUBLIC_PORTFOLIO } from '../../lib/deployment';
import { fetchBackendStatus } from '@marketlens/analysis-client';
import type { BackendStatus } from '../../lib/ai/live-contract';
export default function AnalysisMode({
  mode,
  onMode,
  disabled,
  status,
  onStatus,
  consent,
  onConsent,
}: {
  mode: 'simulated' | 'ai-generated';
  onMode: (value: 'simulated' | 'ai-generated') => void;
  disabled: boolean;
  status: BackendStatus | null;
  onStatus: (status: BackendStatus | null) => void;
  consent: boolean;
  onConsent: (value: boolean) => void;
}) {
  const [error, setError] = useState('');
  const [checking, setChecking] = useState(false);
  async function check() {
    setChecking(true);
    setError('');
    try {
      onStatus(await fetchBackendStatus());
    } catch {
      onStatus(null);
      setError('Configured backend not found. Start the local API server or use free simulation.');
    } finally {
      setChecking(false);
    }
  }
  if (PUBLIC_PORTFOLIO)
    return (
      <section className="analysis-mode panel" aria-labelledby="analysis-mode-title">
        <h2 id="analysis-mode-title">Free portfolio simulation</h2>
        <label>
          Current analysis mode
          <select value="simulated" onChange={() => undefined} disabled={disabled}>
            <option value="simulated">Simulated analysis — free, offline</option>
            <option value="ai-generated" disabled>
              Live AI — unavailable in this public demo
            </option>
          </select>
        </label>
        <p>
          This public demonstration runs fixed local rules. Live AI is disabled, no backend is
          deployed, and no API key or account is needed. Genuine AI analysis has not been validated.
        </p>
      </section>
    );
  return (
    <section className="analysis-mode panel" aria-labelledby="analysis-mode-title">
      <h2 id="analysis-mode-title">Choose analysis mode</h2>
      <label>
        Current analysis mode
        <select
          value={mode}
          disabled={disabled}
          onChange={(e) => onMode(e.target.value as typeof mode)}
        >
          <option value="simulated">Simulated analysis — free, offline</option>
          <option value="ai-generated">AI-powered analysis — requires configured backend</option>
        </select>
      </label>
      {mode === 'simulated' ? (
        <p>
          Deterministic fixed rules run locally. No AI provider, network or API charge is required.
        </p>
      ) : (
        <>
          <p>
            AI mode sends supplied project context and excerpts to OpenAI through the local backend.
            Model interpretations remain unverified. API billing is separate from ChatGPT and Codex
            subscriptions.
          </p>
          <button
            className="button button-secondary"
            disabled={disabled || checking}
            onClick={check}
          >
            {checking ? 'Checking backend…' : 'Check backend & usage'}
          </button>
          {error && (
            <p className="form-error" role="alert">
              {error}
            </p>
          )}
          {status && (
            <div className="backend-status" role="status">
              <strong>{status.available ? 'Backend ready' : 'Live AI unavailable'}</strong>
              <p>{status.reason}</p>
              <p>
                Model: {status.model} · Input limit: {status.maxInputTokens.toLocaleString()} tokens
                · Output limit: {status.maxOutputTokens.toLocaleString()} tokens
              </p>
              <p>
                Per-run ceiling: ${status.perRunLimitUsd.toFixed(4)} · Worst-case reservation: $
                {status.worstCaseReservationUsd.toFixed(4)} · {status.requestsPerMinute}{' '}
                requests/min · {status.concurrency} concurrent
              </p>
              {status.usage && (
                <p>
                  UTC month {status.usage.month}: ${status.usage.accountedUsd.toFixed(4)} accounted
                  or reserved / ${status.usage.monthlyLimitUsd.toFixed(2)} ceiling.
                  Uncertain/reserved: ${status.usage.uncertainOrReservedUsd.toFixed(4)}. Remaining:
                  ${status.usage.remainingUsd.toFixed(4)}.
                </p>
              )}
              <p>
                Pricing reviewed {status.priceReviewed}; review required after {status.priceExpires}
                . Displayed usage may change; the server checks each run.
              </p>
            </div>
          )}
          <label className="consent-control">
            <input
              type="checkbox"
              checked={consent}
              disabled={disabled}
              onChange={(e) => onConsent(e.target.checked)}
            />
            I understand that AI mode sends these public or labelled synthetic excerpts to OpenAI
            and may incur API charges after owner-approved activation.
          </label>
          <p>
            Stopping a request is best effort. Unknown billing outcomes keep the full reservation;
            there are no automatic retries.
          </p>
        </>
      )}
    </section>
  );
}
