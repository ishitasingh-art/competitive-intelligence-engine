# Deterministic mock provider

> Historical Phase 4A baseline. Phase 4B adds a disabled real-provider backend and browser draft persistence; see [current architecture](LIVE-AI-ARCHITECTURE.md) and [configuration](API-CONFIGURATION.md).

## What it is

`DeterministicMockProvider` is a local, rule-based implementation of `AnalysisProvider`. It returns a schema-validated simulated result without an LLM, API key, fetch, tool execution, clock or randomness. Identical validated inputs produce identical structured output. The UI adds a short loading yield; that is not model execution or a network request.

Its purpose is to verify the end-to-end evidence, schema, traceability and UI contracts before considering a real provider. It does not provide genuine semantic AI analysis.

## How input affects output

- Each evidence record yields an unverified observation with its exact supplied excerpt. A user’s `vendor-claim` label is retained as attribution, not upgraded to verification.
- Feature review groups product-page, documentation and user-note records by company. It does not infer that a feature exists, is missing, is comparable, or is superior.
- Messaging review uses product-page or messaging records and the user-defined target customer. Pricing-only material yields unknown messaging.
- Positioning preparation requires evidence from at least two companies; otherwise it is unknown.
- Opportunity preparation uses the supplied objective and evidence to suggest validation work, never proven demand or an underserved market.
- Battlecard preparation requires evidence for both the primary product and the relevant competitor. Win/loss conditions remain explicitly unknown; discovery questions use the supplied audience/company names.
- GTM preparation suggests an evidence-review sprint and subsequent buyer research. Metrics are proposed learning targets, not observed results.

The templates adapt to the actual project, category, company, record count and supplied passages. They do not import or reproduce the Salesforce commerce fixture, synthetic demo, or an unrelated canned case study.

Only the first relevant passage may be shown inline in a grouped output to avoid repeating a large corpus; all relevant IDs remain linked to original records. Every observation retains its own exact excerpt.

## Missing and conflicting information

With zero excerpts, observations are empty and all other generated items are explicitly unknown, with no fabricated source IDs. Sparse evidence leaves company/category-specific gaps unknown. A website address or user product description is never used as a substitute source.

The output schema can represent conflicting information, and state consistency is validated. The mock does not semantically detect contradictions or fabricate conflicts merely to demonstrate that state. Users must inspect the source records and record/review contradictions separately.

## Output checks

The wrapper validates the request, passes a clone to the provider and compares the result with the retained original. It rejects incorrect mode/provider identity, missing simulation flags, unknown references/companies, duplicate output IDs, altered quotation text, missing citations on non-unknown items and unsupported fact promotion. It cannot prove semantic truth, complete context or whether a proposed hypothesis is useful.

`source-backed-observation` cannot be assigned automatically from untrusted input. Human verification is not an output label. Real-provider execution is blocked before its method can run in Phase 4A; browser tests and unit tests need no network or credentials.

## Limits and exports

Input and output limits are enforced by the shared schemas. The validated response is limited to 750,000 UTF-8 bytes. Markdown/JSON exporters revalidate it and include simulated labels, trust states, exact evidence IDs and limitations. Editing/deleting evidence invalidates results.

See [AI architecture](AI-ARCHITECTURE.md), [input guide](EVIDENCE-INPUT-GUIDE.md) and [security/cost plan](AI-SECURITY-COST-PLAN.md) for the future integration boundary.
