# Phase 4B — real AI integration architecture

Phase 4B implements an OpenAI Responses API adapter and a local Node backend. **Live execution remains disabled.** Development and acceptance tests replace every provider call with a mock; no account, credits or real API calls were used.

## Processing flow

```text
React + Vite: project, public evidence, mode and local draft
  ├─ Simulation → existing deterministic provider → shared output validator
  └─ AI mode → POST /api/ai/analyze (local Vite proxy)
      → local host/origin + body checks → shared request validator
      → approval/configuration/pricing/kill checks
      → SQLite atomic budget, rate and concurrency reservation
      → OpenAI input-token count of instructions + data + output schema
      → input-token ceiling check → tool-free Responses request
      → usage accounting → shared output and evidence integrity validation
      → safe JSON response → repeated browser validation → result/source views
```

React, TypeScript, Vite, Zod and the existing visual system are preserved. Node.js **24.12+** runs TypeScript directly and supplies `node:sqlite`; native `fetch` makes the two fixed HTTPS requests. No new npm dependency, database service, queue, worker or microservice was added. The SQLite file is the minimum durable state needed to preserve usage reservations across restarts. It stores run IDs, request hashes, token counts and accounting state, not API keys or raw evidence.

## Provider boundary

The existing `AnalysisProvider`/`runAnalysis` path remains simulated-only, preserving offline use. The server's `OpenAIAdapter` handles provider-specific count/generation transport; `AnalysisService` owns billable orchestration and all controls. A browser adapter calls the application endpoint, never OpenAI directly. Both execution paths use the existing `AnalysisRequest`, seven result schemas and `validateAnalysis` contract.

`server/openai.ts` builds a fixed model, standard service tier, `store:false`, foreground request, disabled truncation, no tools and JSON Schema Structured Outputs. The system instruction is separate from the JSON user payload. All project/evidence fields are untrusted. No page fetches, tool execution, hidden case-study injection or automatic human verification are available.

Model output must distinguish quoted input/vendor assertions, model interpretations, strategic hypotheses, unknowns and supported conflicts. Every non-unknown item needs references belonging to its stated companies; quotations must exactly match supplied excerpts. Provider identity/mode, unique IDs, response size, assumptions, limitations, confidence rationale and trust states are checked. Source-backed fact promotion remains blocked. Invalid output is rejected without invented citations or silent repair. Structural validation cannot establish semantic truth.

The provider response's model must match the fixed allowlist. Successful output requires one completed structured text response. Refusals, incomplete results, unexpected output items, wrong usage, bad JSON and transport failures are handled safely. No automatic retry is implemented.

## Local API

- `GET /api/ai/status`: safe availability, model, limits, pricing review dates and current ledger totals; no credentials.
- `POST /api/ai/analyze`: accepts only the strict existing analysis request, returns `{ result, model, runId, usage }`.
- Server binds **127.0.0.1:3002**. Vite development forwards `/api` from port 3000. Only local Host values and the exact localhost/127.0.0.1 port-3000 browser origins are accepted; no wildcard CORS.
- Invalid body types, compression, oversized bodies and nonlocal origins are rejected. Responses use no-store and do not echo raw vendor errors.

This is an owner-operated local API, not an authenticated public service. Origin/Host checks are browser protections, not user authentication; a non-browser caller can forge them. Do not expose a live backend through a public tunnel or reverse proxy. A public multi-user service needs real access control and shared durable accounting before deployment. Static portfolio hosting can continue to offer simulation and local draft features without the backend.

## Draft and result lifecycle

One current draft is auto-saved in `localStorage`. It includes project, evidence IDs/records, analysis mode, step and a validated result. Refresh restores it. Evidence changes clear generated analysis before saving; mode changes also clear the old result. Starting/deleting a project removes its saved draft.

Complete draft JSON supports backup and restoration; it is separate from evidence-import JSON and report JSON. Import validates the full request/result/provider/reference contract and replaces the current draft. Imported model output is untrusted file content, not proof that a server ran it. Unknown fields, including credentials, are rejected. Corrupt stored data is retained until explicit deletion/import recovery; unavailable or full storage produces a session-only warning.

Browser storage is unencrypted and not confidential storage. No credentials belong there. Cross-tab changes are last-writer-wins; there is no project library, collaboration or automatic merge.

See [configuration](API-CONFIGURATION.md), [cost controls](LIVE-AI-COST-CONTROLS.md), [model assessment](MODEL-PRICING-ASSESSMENT.md) and [security limitations](PHASE-4B-SECURITY.md).
