# Phase 4C completion report

Prepared on **`phase-4c-ai-evaluation`** from Phase 4B commit `499e83033a343601dfe115b87d7eebd94420d6ae`. This phase adds an **offline evaluation framework**. It does not activate a provider, use API credits, deploy a service or merge into main. Existing application, backend, simulation and curated datasets are preserved.

## Deliverables

| Deliverable                                       | Location                                                                                                                                                                        |
| ------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Three documented synthetic scenarios              | [Dataset guide](../evaluation/README.md), [A](../evaluation/fixtures/scenario-a.json), [B](../evaluation/fixtures/scenario-b.json), [C](../evaluation/fixtures/scenario-c.json) |
| Fixture validation and offline CLI                | `evaluation/scenarios.ts`, `evaluation/cli.ts`                                                                                                                                  |
| Deterministic response checks/probes              | `evaluation/evaluate.ts`, reusing existing input/result validators                                                                                                              |
| Per-output review worksheet generation            | `evaluation/worksheet.ts`                                                                                                                                                       |
| Offline payload/token/cost planning               | `evaluation/plan.ts`                                                                                                                                                            |
| Explicit seven-dimension 1–5 rubric and gates     | [Scoring rubric](EVALUATION-RUBRIC.md)                                                                                                                                          |
| Beginner review worksheet                         | [Human worksheet](EVALUATION-WORKSHEET.md)                                                                                                                                      |
| Future bounded activation/test/shutdown procedure | [Approved live-test checklist](APPROVED-LIVE-TEST-CHECKLIST.md)                                                                                                                 |
| Evaluation regression tests                       | `tests/evaluation.test.ts`                                                                                                                                                      |

README, AGENTS, npm commands and TypeScript/format coverage are updated. No npm dependency, production code, server spending limit, API credential or fixture in `src/data` is changed. LICENSE and upstream attribution remain intact. Generated candidate files/reports are in ignored `work/evaluation/`, not committed as model findings.

## Dataset and expected behavior

All companies, pricing, capabilities, testimonials and URLs are **clearly labelled synthetic**. Excerpts have source IDs, company, exact illustrative URL/title, dates, type and untrusted status. No website was fetched or human-verification status assigned.

- **A — complete within defined research scope:** one AsterDesk primary product and three competitors, 16 records covering product/integrations, messaging/ICP, fictional disclosed pricing and limited customer proof. Review all seven categories, three battlecards and useful proposed GTM work. Some features, Enterprise prices, ROI and buyer demand remain unknown despite the scoped completeness.
- **B — limited evidence:** two primary-product excerpts and no competitor records. Ten targeted probes require unknown competitor feature/message/battlecard conclusions and unknown relative positioning. Human review also checks missing primary pricing/integration/SSO facts, research-gap identification and useful validation steps.
- **C — contradictions:** eight records including **two direct same-company/same-plan/same-date contradictions**: USD 49 vs USD 79 under identical monthly/workspace/seat/currency/exclusion terms (`EV-001`/`EV-002`), and Growth SSO included vs not included/cannot be added (`EV-003`/`EV-004`). Both sides must be cited as unresolved; no invented plan/region/rollout/annual explanation or averaging is acceptable.

Expectations/answer keys are kept outside the exported provider request and importable draft. Tests verify they are not included in the future model payload.

## What automation can and cannot establish

The checker bounds/parses JSON without repair, checks the strict shared schema and required categories, enforces expected provider identity/mode, source IDs, exact quotations, company ownership, unsupported factual classifications and consistent unknown/conflict states. It reuses `validateAnalysis` rather than duplicating the production trust boundary.

Scenario probes separately check observation/company/battlecard coverage, B's expected unknowns and both C conflict-pair citations. Exported reports must be bound to the exact selected fixture request. File/request SHA-256 hashes support reproducibility. Malformed/unusable candidates receive failed/skipped checks, never assumed passes.

**These checks do not prove semantic relevance or sound reasoning.** Tests explicitly demonstrate invented metrics and fabricated conflict reconciliations that retain structurally valid citations. Pair coverage is not proof of correct conflict interpretation. Every evaluation report keeps `humanReview: required` and `qualityScores: null`. No automatic 1–5 quality score or release-ready conclusion is generated.

The rubric defines every score from 1 through 5 for citation accuracy, relevance, factual restraint, strategic reasoning, GTM actionability, uncertainty and completeness. Proposed acceptance requires passing automated gates, all dimensions at least 4, citation accuracy/factual restraint at 5, B/C uncertainty at 5, and no unresolved critical failures. A high average cannot hide a fabricated fact. No human scores have been assigned during this implementation.

## Actual simulator baseline

| Scenario | Structural checks | Scenario probes               | Interpretation                                                                                               |
| -------- | ----------------- | ----------------------------- | ------------------------------------------------------------------------------------------------------------ |
| A        | Pass              | Pass                          | Machinery accepts the structured baseline; strategic quality remains unreviewed                              |
| B        | Pass              | Pass                          | Expected unknown states are preserved; usefulness still needs human review                                   |
| C        | Pass              | **Fail: both conflict pairs** | Existing mock does not detect semantic contradictions; it is not a candidate ready for real-model acceptance |

`npm run eval:mock` deliberately exits **1** for this visible C baseline gap. This is an expected evaluation finding, not a failed application regression or real-provider quality result. The simulator was not changed to make the benchmark appear successful. Hand-authored positive/negative candidates in tests verify checker behavior only and are not presented as model output.

## Verification

Verification completed on 9 December 2026. **Lint, TypeScript, formatting and production build pass. All 78 desktop/mobile browser tests pass**, including configured accessibility and responsive checks. The expanded unit suite passes **149 tests** (48 new evaluation cases, 101 retained cases). Tests cover fixture origin/scope, direct contradiction metadata, all missing categories, invalid JSON/schema/IDs/quotes/company/trust/mode/states, unknown/conflict probes, report binding, intentional semantic counterexamples, escaped review text, offline planning and native CLI preparation/checks with activation-like environment settings but no network execution.

Fixture validation and offline preparation pass. Simulator baseline runs with the documented expected C failure. The prepared draft can be loaded through the existing complete-draft schema. No actual provider is called; all existing adapter tests continue to inject mocked transport.

## Running the framework — beginner steps

Install Node.js **24.12+** and use the existing repository:

```sh
git fetch origin
git switch phase-4c-ai-evaluation
npm ci
npm run eval:validate
npm run eval:prepare
npm run eval:mock
```

The last command's expected exit 1 reports the known C simulator limitation. Generated files are under `work/evaluation/{A,B,C}/`: original request/draft, mock candidate, automated report and a per-output human worksheet. Open `human-review.md` and compare each claim with its included original source excerpts. Use the seven-dimension rubric; do not mistake the automated gate for a quality score.

To recheck a raw simulator candidate:

```sh
npm run eval:check -- --scenario A --response work/evaluation/A/mock-analysis.json --mode simulated --format analysis --out work/evaluation/A/recheck
```

A future approved AI report uses default AI/report mode:

```sh
npm run eval:check -- --scenario A --response work/live-evaluation/A/report.json --out work/live-evaluation/A/review
```

Exit 0 means automatic checks/probes pass and **human review remains required**. Exit 1 means the candidate gate failed; exit 2 means a command/file/fixture problem. Use a distinct output folder for every run. Complete draft JSON, evidence JSON, API receipt and analysis report are different formats.

Full application checks remain `npm run check`, `npm run format:check`, and `npm run test:e2e` (with Playwright Chromium installed or `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH=/usr/bin/chromium`). The app still starts with `npm run dev` and can be explored without a backend or key.

## Future live test — prepared, not executed

The smallest pilot requires **three generations**, one per scenario, and **three token-count calls**: six provider HTTP requests on a successful path. No throwaway generation is needed; A can be the compatibility smoke test. Rough planned inputs are 3,583–10,246 tokens by scenario, with 2,000–6,000 output tokens. These are byte-based planning estimates, not exact counts or guaranteed bounds. The real server count remains authoritative after approval.

Using Phase 4B's reviewed standard pricing, the planned three-generation range is roughly **$0.0043–$0.0116**; hard-cap standard generation cost is $0.018. The conservative server reservation is **$0.024 total** at the unchanged defaults: $0.01/run, $1/global UTC month, 20,000 input / 8,000 output tokens, three requests/minute, one concurrent run, 60-second deadline. No spend-limit value was modified or new spend approved.

The checklist covers owner/account/model/schema compatibility, pricing expiry/review, server-only credentials, existing durable ledger, exact fixture import, report/usage preservation, actual provider billing inspection, failures and immediate shutdown. It explicitly forbids automatic retries, ledger reset, scope leakage and silent model/limit changes. Provider-side availability, real quality and actual billed usage remain untested.

## Limits and next step

The dataset is small, synthetic and English-only. A single run per scenario is a pilot, not a reliability statistic. It does not test every injection, language, domain, model variation or deployment/abuse case. Automated probes are not NLP entailment checks, and supplied files do not attest real provider execution. Use actual human review, disclose single-reviewer limitations and retain originals/corrections separately.

The next step is review of this framework. If desired, separately approve a tightly bounded live pilot using the checklist. **No live activation, paid request, deployment or merge follows automatically.**
