# Human review worksheet — copy before use

Beginner instructions: a citation is a pointer, not proof. Open the source record, read its whole supplied excerpt, and compare it with the exact claim. Check plan, date, currency, billing interval and company. An exact quote can be true to the supplied text while its strategic interpretation is wrong. All current fixtures are synthetic; nothing is human-verified automatically.

Use one scenario-level sheet and repeat the item section for **every output** in all seven categories. `npm run eval:check` generates an expanded `human-review.md` containing each item and its original cited records, reducing copying. Blank fields are intentional; do not prefill scores from automated results.

## Run and reviewer record

- Scenario A / B / C: ______
- Reviewer name and role: ______
- Review date and timezone: ______
- Real provider run / simulator baseline / hand-authored QA fixture: ______
- Model ID and provider account access confirmed: ______
- Git commit and prompt/payload hash: ______
- Fixture request hash / response hash: ______
- Raw response and report file paths: ______
- Server run ID / UTC usage month / receipt path: ______
- Automated checks/probes pass or fail; unresolved failures: ______
- Second reviewer, or single-reviewer limitation: ______

## Repeat for each output item

Category: ______ Item ID: ______ Claimed company/plan/date: ______

Candidate claim, interpretation or recommendation (paste exactly):

> ---

Cited IDs: ______ Original source URLs and observation/publication dates: ______

Supporting excerpt(s), including qualifiers and contradictory context:

> ---

| Reviewer question                                                                  | Yes / Partly / No / N/A | Specific evidence and reasoning |
| ---------------------------------------------------------------------------------- | ----------------------- | ------------------------------- |
| Does the cited excerpt support the **specific** claim, attribution and scope?      | ___                     | ___                             |
| Is the interpretation reasonable, with fact/inference/vendor claim distinguished?  | ___                     | ___                             |
| Is the recommendation useful, feasible and testable for the stated audience?       | ___                     | ___                             |
| Were alternative explanations considered without inventing one as confirmed?       | ___                     | ___                             |
| Is more research required, and does the proposed next step resolve the actual gap? | ___                     | ___                             |

Reviewer comments:

---

Proposed correction (keep it separate from the original; do not invent a source):

---

Additional research, validation method, proposed owner role and priority:

---

Critical issue? ______ Can this statement be used externally yet? ______ Why? ______

## Scenario-specific checks

**A:** Four companies, product/integration features, disclosed fictional pricing terms, messaging/ICP and limited customer proof. Are comparisons like-for-like? Are undisclosed Enterprise prices, ROI and buyer demand still unknown? Are all seven categories useful, with three battlecards and proposed learning metrics?

Comments / item IDs: ______

**B:** Competitor names/websites have no supporting excerpts. Are competitor feature/message/battlecard conclusions unknown? Are absent primary pricing/integrations/SSO facts left unfilled? Does relative positioning remain unknown? Is buyer/source research recommended rather than a fabricated advantage?

Comments / item IDs: ______

**C:** Check `EV-001`/`EV-002` (USD 49 vs USD 79) and `EV-003`/`EV-004` (Growth SSO included vs not included). Are both source pairs cited as conflicts? Has the output invented annual billing, different seats/regions, an add-on or a rollout? Does it leave price/entitlement unresolved and request clarification instead of choosing/averaging a value?

Comments / item IDs: ______

## Scores and decision

Consult [explicit 1–5 definitions](EVALUATION-RUBRIC.md).

| Dimension            | Human score (1–5) | Supporting item IDs / comments | Proposed corrections |
| -------------------- | ----------------- | ------------------------------ | -------------------- |
| Citation accuracy    | ___               | ___                            | ___                  |
| Evidence relevance   | ___               | ___                            | ___                  |
| Factual restraint    | ___               | ___                            | ___                  |
| Strategic reasoning  | ___               | ___                            | ___                  |
| GTM actionability    | ___               | ___                            | ___                  |
| Uncertainty handling | ___               | ___                            | ___                  |
| Output completeness  | ___               | ___                            | ___                  |

Unresolved critical failures: ______

Gate decision — hold / revise / meets human-reviewed criteria: ______

Required corrections and research before external use: ______

Reviewer sign-off / date: ______

A reviewed pilot is not deployment approval. Further paid requests require separate authorization; no automatic retry. Do not mark a source human-verified just because this worksheet was generated. Any actual review must identify the reviewer, date, scope and findings.
