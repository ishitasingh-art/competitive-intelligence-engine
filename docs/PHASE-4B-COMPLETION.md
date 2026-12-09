# Phase 4B completion report

Implemented on **`phase-4b-live-ai`**, based on Phase 4A commit `46d82730e5017288ebd70d69d4f48005abd9ff80`. No merge or public deployment is included. **Live AI remains disabled. No real API call, paid account creation, credit purchase or API charge occurred during implementation.**

## Features implemented

- A genuine OpenAI Responses API adapter, using the documented input-token count endpoint and strict JSON Schema output, with a fixed economical model and no tools. Its live protocol is exercised using mocked HTTP responses; actual account access and model quality have not been tested.
- A minimal Node local API that revalidates project/evidence input, validates all seven output categories, checks provider identity and citations against original evidence, handles safe failures/timeouts/cancellation and does not retry automatically.
- Server-enforced per-request input/output limits, per-run/global monthly budgets, persistent rate/concurrency limits, kill switch, usage reconciliation, durable halt and uncertain-charge reservation handling.
- A clear simulation/AI mode selector, backend availability and usage display, off-device-processing acknowledgement, model interpretation labels, source inspection, recoverable errors and mode-correct Markdown/JSON exports.
- One auto-saved local draft with refresh restoration, explicit deletion, complete versioned JSON backup/import, preserved source IDs, schema validation and result invalidation after evidence/mode changes. Browser storage is explicitly labelled unencrypted; credentials are excluded.
- Existing offline simulation and both curated workspaces retained. Their data, original MIT licence and upstream attribution are unchanged.

## Architecture and stack decisions

React + TypeScript + Vite remain the frontend. The optional backend uses **Node.js 24.12+**, native fetch and built-in SQLite. **No npm dependency was added.** The Node engine requirement and lockfile root metadata were updated for the built-in runtime capabilities; dependency versions are unchanged.

A single durable usage file is the minimum state needed to avoid resetting spending controls on restart. It needs no database service. SQLite transactions atomically reserve budget/rate/concurrency before any provider work. All backend processes must use the same file and limits. No queue, worker, microservice or raw-evidence server database was added.

Server code stays outside the browser graph. The browser calls the local application API; the server alone holds the key. The simulator retains its existing provider-independent execution path. Both paths share request/result schemas and evidence integrity checks. The app never fetches supplied source URLs.

Architecture: [real AI flow](LIVE-AI-ARCHITECTURE.md). Configuration: [beginner guide](API-CONFIGURATION.md). Security and accounting scope: [security limitations](PHASE-4B-SECURITY.md), [cost controls](LIVE-AI-COST-CONTROLS.md).

## Model and cost assessment

Official OpenAI docs retrieved **9 December 2026** list **GPT-6 Luna** with Structured Outputs at **$0.10/M input** and **$0.50/M output tokens**. It is the economical first evaluation candidate, not a proven quality winner. An illustrative 20,000-input/8,000-output-token generation costs **$0.006** at standard rates; 100 such generations are **$0.60**, excluding other billing effects.

The server conservatively reserves **$0.008** at the default caps, using higher accounting rates to cover reviewed cache-write/regional pricing with headroom. Example ceilings are $0.01/run and $1/month, inactive while live mode is disabled. Pricing expires in code after 8 January 2027 and must be reviewed before further calls. API billing is separate from ChatGPT/Codex subscriptions.

Sources, alternatives, formula and limitations: [model/pricing assessment](MODEL-PRICING-ASSESSMENT.md).

## Files added or changed

| Area                        | Files                                                                                                                                                                   |
| --------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Backend                     | `server/config.ts`, `http.ts`, `index.ts`, `init-ledger.ts`, `ledger.ts`, `openai.ts`, `service.ts`                                                                     |
| Shared live/draft contracts | `src/lib/ai/draft.ts`, `live.ts`, `live-contract.ts`; existing `export.ts`, `output.ts`, `provider.ts` updated for dual-mode export/Node-compatible shared imports      |
| UI                          | New `AnalysisMode.tsx` and `DraftTools.tsx`; `AIWorkspace.tsx`, `EvidenceInput.tsx`, `AnalysisResults.tsx`, `App.tsx`, `TrustGuide.tsx`, `styles.css`                   |
| Tests                       | `tests/live-engine.test.ts`, `draft.test.ts`, `helpers/live-fixture.ts`, `e2e/phase4b.spec.ts`; prior AI refresh expectation updated for persistence                    |
| Setup                       | `.env.example` with disabled placeholders, `.gitignore`, `package.json`, `package-lock.json` root engine metadata, `tsconfig.json`, Vite development proxy, `AGENTS.md` |
| Documentation               | README, six Phase 4B documents and pointers from historical Phase 4A guides                                                                                             |
| Screenshots                 | Seven `docs/screenshots/phase4b-*.png` captures; prior phase captures retained                                                                                          |

`LICENSE`, `docs/UPSTREAM-README.md`, `src/data/demo.ts` and `src/data/commerce.ts` are unchanged. No real credential, `.env`, usage ledger, research secret or generated runtime file is committed.

## Tests and actual verification

Verification completed on 9 December 2026. **Lint, TypeScript, production build and formatting pass.** The full desktop/mobile suite passed **78 tests**, including 16 new Phase 4B cases. Unit/control tests passed **101 tests**, including 47 new cases beyond Phase 4A. No test contacts the real OpenAI API.

The final production/disabled-backend smoke captured seven screenshots, restored the saved draft after refresh, and passed six 320/768/1,024-pixel width checks with **zero page errors and zero external requests**. A scan of built frontend assets found no server key variable, SQLite import, server prompt or test credential sentinel.

Coverage includes:

- Mocked genuine adapter request/response protocol, structured output, untrusted evidence isolation and fixed tool-free prompt configuration.
- Forged references, changed quotations, cross-company substitution, unsupported fact promotion, wrong modes/provider IDs, refusals/incomplete output, size and usage mismatches.
- Disabled execution, strict server request/host/origin/body validation, token limits, run/monthly ceilings, overlapping reservations across shared-ledger services, rate persistence and budget exhaustion.
- Provider failures, deadlines even when transport ignores abort, pre/in-flight cancellation, late token-count replies, kill switch, pricing expiry, durable halts and month-crossing/crash holds.
- Complete draft export/deletion/restoration, corrupt/oversize/credential-field imports, storage failures, refresh retention, stale-result clearing, live-mode labels/usage, error recovery and citation inspection.
- Existing synthetic and public-source workspace regressions, desktop/mobile flows, responsive widths and configured axe accessibility scans. Automated scans do not replace manual accessibility review.

A native Node startup smoke test confirms safe disabled status and HTTP 503 rejection of a live request without a key or ledger. The dependency audit reports **0 known vulnerabilities** at verification time; this is not a security guarantee.

## Screenshots

Captures use fictional AsterDesk/RivalWorks context and **explicitly labelled synthetic excerpts** at illustrative `example.com` URLs. Simulation screens use the production build; disabled-backend screens use the actual local development proxy and disabled Node server. No screenshot represents a real model call or researched competitor finding.

| View                                  | Capture                                                                                                                 |
| ------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| Evidence input/source register        | [Desktop](screenshots/phase4b-evidence-desktop.png)                                                                     |
| Local saving and complete JSON backup | [Desktop](screenshots/phase4b-draft-backup-desktop.png)                                                                 |
| Free simulated results                | [Desktop](screenshots/phase4b-simulation-desktop.png) · [Mobile](screenshots/phase4b-simulation-mobile.png)             |
| Exact supplied source inspection      | [Desktop](screenshots/phase4b-source-desktop.png)                                                                       |
| Actual disabled API and usage limits  | [Desktop](screenshots/phase4b-disabled-backend-desktop.png) · [Mobile](screenshots/phase4b-disabled-backend-mobile.png) |

## Local setup

Install Node.js 24 LTS **24.12+** and Git. For an existing clone:

```sh
git fetch origin
git switch phase-4b-live-ai
npm ci
npm run dev
```

Open **http://localhost:3000/#/ai-workspace**. Use simulation with no key or account. Create a project, add public/labelled synthetic evidence, run analysis and inspect sources. Draft saving begins after project creation; use the complete backup controls to export/import/delete the single current local draft. Review downloaded files before sharing.

Optional second terminal, in the same folder:

```sh
npm run server
```

Choose AI mode and check backend status. It correctly reports live mode disabled. The committed configuration provides no API key and does not activate billing. Do not add a real key or enable either activation setting until the owner separately approves the implementation, data handling and budgets. The [configuration guide](API-CONFIGURATION.md) documents prepared activation, one-time ledger initialization and stopping controls.

Validation commands:

```sh
npm run check
npm run format:check
npx playwright install chromium
npm run test:e2e
```

An installed Chromium can be used on Linux: `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH=/usr/bin/chromium npm run test:e2e -- --workers=2`. Stop a port-3000 production preview before browser tests. `npm run build` then `npm run preview` shows the static production app; the development API proxy is not part of that preview.

## Remaining limitations and next steps

- **No real-model evaluation:** model access, schema compatibility for the owner's account, quality, latency and invoice behavior require a separately approved small live smoke test. Mocked tests prove integration/control behavior, not model intelligence or factual accuracy.
- **Evidence remains unverified:** correct JSON and citations do not establish truth, authenticity, relevance or useful strategy. Model interpretations need human review; no automatic human/source-backed fact promotion is permitted.
- **Local-only backend:** no public authentication or multi-user service. Do not expose an activated API through a public proxy/tunnel. Public hosting needs authentication, abuse controls and authoritative shared persistent accounting.
- **Conditional spending bound:** the ledger covers this app, assuming durable shared state, reviewed rates and provider compliance. It is not an API-account invoice guarantee. Other clients, taxes, price changes, provider overruns, lost/rolled-back storage and administrator resets remain outside its control.
- **Conservative fail-closed recovery:** uncertain charges and month-crossing runs retain maximum reservations; crashes can retain active capacity. Reconcile manually before any controlled repair. No automatic expiry/reset mechanism is supplied.
- **One browser draft:** localStorage is unencrypted, browser-specific and last-writer-wins across tabs. No project library, collaboration, history or encrypted storage. Complete draft JSON is a backup, not secure storage.
- **No collection:** no scraping, browsing, source retrieval, monitoring or external tools were added. No public deployment or merge was performed.

Recommended next work: owner reviews the completed branch, model/pricing assessment and security/accounting limits; approve a very small live evaluation only if desired. Evaluate public/synthetic cases against a human rubric for citation fidelity, unsupported claims, uncertainty and practical PMM usefulness. Keep simulation available. Treat a public live portfolio backend as a separate access-control/deployment phase.

Original attribution remains **MIT, Copyright (c) 2025 bonus414**, [ai-competitor-toolkit](https://github.com/bonus414/ai-competitor-toolkit).
