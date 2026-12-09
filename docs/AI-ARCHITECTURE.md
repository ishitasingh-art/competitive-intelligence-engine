# AI-ready architecture — Phase 4A

> Historical Phase 4A baseline. Phase 4B adds a disabled real-provider backend and browser draft persistence; see [current architecture](LIVE-AI-ARCHITECTURE.md) and [configuration](API-CONFIGURATION.md).

Phase 4A adds **AI Research Workspace**, a local input/evidence/simulated-analysis workflow. It does not activate a language model. The synthetic demo and public-source commerce case study remain separate, unchanged datasets.

## Processing boundary

```text
Project form → project validation
Manual / JSON evidence → strict ingestion, attribution, duplicate and size checks
Validated request → Phase 4A provider gate (simulated providers only)
                  → cloned request → deterministic mock
Unknown response → output schema + reference/quote/trust checks
                 → simulated result views → evidence inspection / Markdown / JSON export
```

React + TypeScript + Vite remain the frontend. No backend, database, browser storage, paid service, authentication, scraping or external AI call is needed. Drafts exist in React memory. Navigating to another workspace retains the draft; refresh or explicit discard clears it. No private Salesforce system or source is accessed by the new workflow.

## Input contract

`src/lib/ai/input.ts` defines:

- `projectInputSchema`: one primary product with name, website and description; zero to three competitors with names/websites; target customer and research objective. Company names must be distinct ignoring case.
- `evidenceInputSchema`: company, exact source URL, title, excerpt, observation date, optional publication date, source type and an untrusted verification label.
- `evidenceRecordSchema`: validated input plus a generated session-local evidence ID.
- `analysisRequestSchema`: schema version 1, validated project and evidence records.

Website addresses are reference strings, **not evidence of collected or analysed content**. No URL is fetched. Company attribution and dates are user assertions, not verified facts. Public HTTPS URL form is validated without DNS lookup or ownership checks.

Ingestion is atomic. Unknown fields, unsupported verification labels, malformed JSON, invalid company membership, duplicate passages, dates and size limits cause explicit errors without partial insertion. Company spelling is normalized to the project’s names before provider matching. Evidence IDs are session/report-local, not global IDs.

## Provider-independent interface

`AnalysisProvider` accepts a validated `AnalysisRequest` and optional `AbortSignal`, returning `Promise<unknown>`. Its identity and mode are explicit. The output is unknown until validated; a provider cannot bypass the response boundary by claiming TypeScript compatibility.

`runAnalysis` rejects a non-simulated provider **before** invoking it in Phase 4A. It validates the input, gives the provider a clone, then validates output against the retained original. A provider cannot mutate original evidence to make a forged quote pass. Cancellation is checked before and after execution. The UI uses a short local yield to display loading/cancellation; the provider itself has no clock, randomness or network dependency.

A future server adapter can implement the same request/result contract with `mode: ai-generated`. Enabling that mode requires a separately reviewed implementation: browser-side checks are not access control, and no real-provider endpoint, credentials or activation switch exists in this phase.

## Structured outputs

`src/lib/ai/output.ts` exports named schemas for:

1. Competitive observations.
2. Feature comparisons.
3. Messaging analysis.
4. Positioning hypotheses.
5. Opportunity hypotheses.
6. Battlecard recommendations.
7. GTM recommendations.

Every item contains company IDs, evidence IDs, classification, status, confidence and its rationale, known limitations, assumptions, exact quoted-input references when present, and a simulation flag. Positioning/opportunity items add validation steps; battlecards add win/loss unknowns and discovery questions; GTM items add audience, proposed action, experiment and success metric.

The validator requires existing evidence IDs with correct company attribution, exact quote text, unique item IDs, consistent unknown/conflict states, and a matching provider mode. Non-unknown outputs require supporting evidence. The current confidence vocabulary is low/unknown; it never implies measured model accuracy.

`source-backed-observation` is represented in the contract but rejected for automatically generated output from this untrusted-input workflow. `human-verified` is not an output classification. Quoted material remains `quoted-input` or a user-labelled `vendor-claim`, with status `unverified`. Interpretations/hypotheses cannot silently become facts. Structural validation does not prove semantic truth or adequate context.

## UI and evidence integrity

`AIWorkspace.tsx` owns local project, evidence and result state. Dedicated form, ingestion, results and inspector components reuse the existing visual system. The workflow remains mounted while hidden on other routes, preserving an in-memory draft without affecting curated modules. Each project step has a clear navigation control.

Adding or removing evidence clears the previous result. Project identity cannot be silently edited underneath existing citations; starting a new project requires an explicit discard action. Evidence buttons open the original supplied record in a native dialog. React renders excerpts as literal text, never raw HTML or interpreted instructions.

## Exports

Markdown and JSON exports contain the current request and validated result, evidence metadata, references, assumptions, limitations and prominent simulated/unverified labels. Export revalidates references and rejects stale results. Markdown escapes untrusted markup and quotes input lines; JSON preserves exact supplied strings. Neither format is an executable instruction stream.

The analysis JSON export is a report bundle, not the evidence-import envelope. Full draft restore, project editing, persistence and saved run history are not part of Phase 4A.

## Future backend

A real provider requires a server-held credential, repeated server-side validation, a constrained prompt/data format, tool-free model execution, authoritative quotas, token/cost reservation, timeouts, safe errors and output validation. See [security and cost controls](AI-SECURITY-COST-PLAN.md). No portion of that paid-provider infrastructure is activated here.
