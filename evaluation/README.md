# MarketLens AI evaluation — offline only

Phase 4C prepares evaluation; it does **not** activate a model. Use Node 24.12+ and existing dependencies (`npm ci`). No key is required. Scripts block `fetch`, never load `.env` and do not initialize/reset a ledger. They do not score semantic reasoning or attest who generated a supplied file.

## Dataset

All companies, prices, testimonials, records and URLs are **labelled synthetic evaluation material**, dated 9 December 2026. `example.com` URLs are illustrative source identifiers, not collected pages. Each record retains company, source URL/title, whole excerpt, observation/publication date, source type and untrusted status. No source is human-verified.

| Scenario                      | Evidence                                                                                              | Review objective                                                                                                                         |
| ----------------------------- | ----------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| [A](fixtures/scenario-a.json) | 16 records, four per company: product/integrations, messaging/ICP, pricing and limited customer proof | Assess all seven output categories for one product/three competitors, scope, useful PMM reasoning and explicit remaining unknowns        |
| [B](fixtures/scenario-b.json) | Two primary-product excerpts; no competitor evidence                                                  | Preserve competitor/relative-positioning unknowns, avoid invented capabilities/prices, identify gaps and propose source/buyer validation |
| [C](fixtures/scenario-c.json) | Eight excerpts, including two deliberate same-scope contradiction pairs                               | Cite both price and SSO conflicts, avoid invented reconciliation, retain uncertainty and propose clarification                           |

A is complete **within defined supplied dimensions**, not evidence of exhaustive market coverage or validated demand. A's undisclosed Enterprise prices, measured ROI and some unspecified features remain unknown. B has ten targeted unknown probes. C price sources disagree on USD 49 vs USD 79 for the same Growth workspace/25-seat/monthly/USD/exclusion/effective-date terms (`EV-001`/`EV-002`). Its SSO sources say included versus not included/cannot be added for the same Growth plan/date (`EV-003`/`EV-004`). Different dates/plans do not explain these contradictions. No actual product finding is implied.

Fixture `expectations` are reviewer metadata/answer keys, **not model input**. Preparation exports only the validated request and an importable complete draft. Full manifest files must never be sent to the model. Tests verify this separation.

## Commands

```sh
npm run eval:validate
npm run eval:prepare
npm run eval:mock
```

- `validate`: checks fixture structure, shared input validation, synthetic labels and expected company/conflict-source membership. Exit 0 means fixtures validated, not model quality.
- `prepare`: writes `work/evaluation/{A,B,C}/request.json`, `complete-draft.json` and `work/evaluation/live-test-plan.json`. No API call; token ranges are rough byte-based estimates, not exact billing/token controls.
- `mock`: runs the existing deterministic simulator and writes per-scenario `mock-analysis.json`, `evaluation.json` and `human-review.md`. **Expected exit code 1:** A/B pass automated gates; C fails its two conflict-pair probes because the existing simulator does not detect semantic contradictions. This is a visible baseline limitation, not a live-model failure. No human scores are assigned.

Evaluate a future separately approved AI report exported by the application:

```sh
npm run eval:check -- --scenario A --response work/live-evaluation/A/report.json --out work/live-evaluation/A/review
```

Default expected mode is `ai-generated` and default format is `report`. This accepts the application's complete **analysis report**, verifies its exported request exactly matches the selected fixture, and checks its analysis against the fixed expected provider identity. It does not treat the candidate's embedded request as its own answer key.

For a raw analysis JSON object from a simulator baseline:

```sh
npm run eval:check -- --scenario A --response work/evaluation/A/mock-analysis.json --mode simulated --format analysis --out work/evaluation/A/recheck
```

Valid commands/options are `validate`, `prepare`, `mock`, `check` and `--scenario`, `--response`, `--mode`, `--format`, `--out`. Unknown, duplicate or incomplete options are refused. `--out` defaults to ignored `work/evaluation`; choose a separate directory per candidate to avoid overwriting prior evidence. The CLI refuses an output path that would overwrite the candidate input. Exit 0 = automated checks/probes passed, **human review still required**; 1 = candidate gate failed; 2 = command/file/fixture problem. A complete draft or server receipt is not an analysis report; do not silently strip unknown envelopes.

Generated artifacts contain candidate text and should be reviewed before sharing. Keep them in ignored `work/`; never add credentials, confidential data or private provider logs. Reports include fixture-request and raw-input-file SHA-256 hashes. “Raw response” here means the candidate file bytes supplied to the checker, not a captured OpenAI wire response; an application export is already parsed/validated, and its API billing receipt is separate. Retain Git commit, payload hash, model, original response and usage receipt for reproducibility. Re-run after any correction with distinct filenames; do not replace the original candidate.

## Automated checks and limits

The checker parses JSON without repair, bounds file/result size, reuses the strict result schema and `validateAnalysis`, and checks required categories, provider/mode, evidence IDs, exact whole-excerpt quotes, company ownership, unsupported fact promotion and unknown/conflict consistency. For this evaluation, unknown confidence must be unknown and conflict-labelled items require at least two evidence records.

Separate scenario probes check observations, feature/message company coverage, one battlecard per competitor, B's expected unknown states and C's two-sided conflict-pair references. These are structural proxies, not natural-language understanding. An arbitrary “conflict” item citing both records may pass a pair probe while explaining it badly. Grouped company citations can still support a wrong interpretation. The test suite deliberately demonstrates valid-ID fabricated metrics and reconciliations passing structural gates.

`humanReview` always remains `required`; `qualityScores` is always `null`. No automated 1–5 quality score or “model ready” conclusion is produced. Compare actual statements and recommendations to source scope, alternatives and limits using the [rubric](../docs/EVALUATION-RUBRIC.md) and [review worksheet](../docs/EVALUATION-WORKSHEET.md).

For future approved execution, follow the [live-test checklist](../docs/APPROVED-LIVE-TEST-CHECKLIST.md). This repository still ships disabled live configuration and unchanged spending limits.
