# Security and cost-control plan

> Historical Phase 4A baseline. Phase 4B adds a disabled real-provider backend and browser draft persistence; see [current architecture](LIVE-AI-ARCHITECTURE.md) and [configuration](API-CONFIGURATION.md).

## Active controls in Phase 4A

- Local processing only. No AI API, scraping, crawler, backend endpoint, API key field or paid service is activated.
- Strict Zod schemas bound company count, text lengths, imports, source records and output size. Date, attribution, duplicate and evidence-reference checks run before simulated analysis.
- HTTPS URL form is checked, excluding credentials, IP/local/test hosts, ambiguous whitespace/backslashes and malformed domain labels. There is no DNS lookup, ownership verification or server-side fetch. Passing URL validation does not make a source authentic.
- Imported fields are untrusted. Unknown fields and privileged verification labels are rejected. User assertions are never automatically human-verified.
- Evidence is React text, not HTML or executable instructions. The provider has no tool, evaluation or network capability. The wrapper keeps original input separate from the provider’s clone and verifies exact quotes/IDs afterward.
- All results and exports identify the simulation. Unsupported factual text cannot automatically receive a source-backed classification. Schema validity is not a semantic truth guarantee.
- Raw evidence is not logged, persisted to browser storage, or sent to a server by this workflow. Drafts are in memory; exports are user-triggered local Blob downloads.
- Markdown escapes untrusted structure; JSON retains literal strings. Source links open only when the user chooses them, with `noreferrer` and a new-tab boundary.
- No credentials or `.env` values are committed. `VITE_` variables are public client code and must never contain a secret. No new dependency is necessary.

The UI asks for public evidence or clearly labelled synthetic test material and warns against confidential information. It cannot prove permission, public provenance, or detect every secret pasted into a free-text field. Review exports before sharing. Local browser extensions, screenshots and downloaded files are outside the application’s confidentiality guarantees.

## Future real-provider architecture — not implemented

A real integration requires a server boundary, even if deployed on a free-tier host. Proposed flow:

```text
Browser → authenticated / invite-restricted analysis endpoint
        → server schema validation, quotas and token/cost reservation
        → constrained provider adapter (server-side key)
        → strict response parsing and provenance checks
        → labelled, validated response to browser
```

Reuse the current request and seven result schemas. The server must revalidate everything; client validation and `allowLiveProviders: false` are not server-side access control. A future browser adapter would call only the application endpoint, never the model vendor directly. No such endpoint or activation switch is present now.

The API credential belongs in a host secret store/server environment (for example, a variable named `AI_API_KEY`), never in React, Git, a browser form, source URLs, request JSON, logs, or `VITE_` variables. Select provider/model only after explicit approval of vendor terms, data handling and pricing. Do not create paid infrastructure as part of this plan.

## Prompt injection and evidence integrity

A language model can treat quoted evidence as instructions despite delimiters. Treat excerpts as data in a separate structured prompt payload, with source IDs and explicit system instructions that evidence cannot redefine the task, trust labels, tools or output contract. Do not concatenate excerpts into system instructions.

Keep browsing, code execution, arbitrary tool calls and secret access disabled for the analysis model. Do not follow instructions or fetch new URLs embedded in evidence. No automatic URL collection is proposed here. If collection is separately approved later, it needs its own SSRF/redirect/DNS/subrequest and resource-limit design.

Validate model JSON and bind every cited ID/quote to the immutable request. Reject missing or changed sources; do not repair a bad response by inventing IDs or evidence. Keep hypotheses labelled as hypotheses. Exact quotes support what was supplied, not the truth of the vendor’s claim. Human-verification metadata requires an actual review process. A real provider does not gain permission to mark its own text source-backed simply because it returns valid JSON.

Test adversarial instructions, cross-company source substitution, forged review states, altered quotes, stale request versions, oversized output and hidden instructions in structured fields before activation. Human review is still needed for important factual/strategic conclusions.

## Authoritative usage and spending limits

Phase 4A has **zero AI API calls and zero AI API charges**. Its character/byte caps bound local work; they are not token counts or billing controls.

Before any real provider is enabled, implement:

1. A fixed allowlist of models and server-owned rates, verified against current vendor pricing. Browser inputs cannot select arbitrary endpoints or override prices.
2. Exact tokenization for the chosen model, with hard input/output token limits. Reject oversized requests with a clear explanation; never silently remove supporting evidence.
3. A worst-case per-run cost estimate using input tokens plus maximum output tokens. Atomically reserve that amount against both per-user and global budgets before calling the vendor.
4. Owner-approved per-run and monthly spend ceilings, concurrency limits, daily request quotas and rate limiting. No budget values are activated or promised by this document.
5. Provider output-token limits, request deadlines, cancellation and bounded response sizes. Include failed/aborted calls in accounting where the provider bills for them.
6. No automatic retry loop. If a retry is approved, it consumes a separately checked reservation; do not retry uncertain timeouts blindly.
7. Reconcile actual usage after completion, release unused reservation and fail closed if accounting/price configuration is unavailable. Add a server-side kill switch that disables requests before paid execution.
8. A small redacted audit record (run ID, request hash, counts, tokens, cost and status), not raw evidence or credentials. Define retention and deletion rules before sending user data off-device.

A free hosting tier does not make a model API free. Budget numbers, provider accounts, credentials and paid plans all require explicit approval before activation.

## Safe errors and operational readiness

Return concise error codes for invalid input, exhausted quota, timeout, cancellation and invalid model output. Never return credential-bearing vendor errors, request headers or raw prompt logs to the browser. Keep a human-readable validation summary without echoing secret values.

Add server-side tests for quota races, repeated/idempotent submissions, tampered browser requests, provider outage, timeouts and usage reconciliation. Confirm consent/privacy expectations for off-device evidence processing. Only then add a live adapter behind a reviewed server configuration; keep the deterministic mock available for offline demonstrations and regression tests.
