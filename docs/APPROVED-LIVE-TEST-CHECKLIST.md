# Future approved live-test checklist — do not execute in Phase 4C

**This is preparation, not permission to spend. Live mode remains disabled. No real API call, key setup, credit purchase, limit change or deployment was performed for Phase 4C.** ChatGPT/Codex subscriptions do not supply API credits for this application.

## Pilot size and expected cost

The minimum useful pilot is **three successful generations: one each for A, B and C**. The current adapter counts tokens once before every generation, so the happy path requires **three count calls + three generation calls = six provider HTTP requests**. Local backend status checks do not call OpenAI. Avoid a separate throwaway generation; the first approved A run can be the compatibility smoke test. Stop after any blocking error; the minimum assumes success and is not permission for retries.

Run `npm run eval:prepare` offline to regenerate payload hashes, sizes and rough token estimates from the current prompt/schema/fixtures. Current planning estimates:

| Scenario | Full request payload UTF-8 bytes | Rough input-token planning range | Planned output range |
| -------- | -------------------------------: | -------------------------------: | -------------------: |
| A        |                           25,615 |                     5,123–10,246 |          2,000–6,000 |
| B        |                           17,913 |                      3,583–7,166 |          2,000–6,000 |
| C        |                           21,130 |                      4,226–8,452 |          2,000–6,000 |

These input ranges use payload bytes divided by 5 and 2.5 for rough English/JSON planning. They are **not measured token counts, reliable bounds, or enforceable billing estimates**. The schema/prompt is a substantial part of the request. Actual count includes model formatting; the approved server's official count endpoint is authoritative. Output ranges are planning assumptions, not observed behavior or a promise of completion. Incomplete output can still cost money.

At Phase 4B's reviewed standard GPT-6 Luna rates ($0.10/M input, $0.50/M output), the ranges suggest roughly **$0.0043–$0.0116 for three generations**. This excludes taxes/other billing effects and is not a quote. At the hard caps (20,000 input + 8,000 output each), standard generation pricing is $0.006/run or $0.018 for three. Conservative server accounting reserves **$0.008/run, $0.024 total** at shipped limits. The latter is the amount that must fit the ledger, regardless of optimistic estimates. Do not infer that the OpenAI account/project cap is $0.024; the application ledger is not an account-wide billing guarantee.

**Limits unchanged from Phase 4B:** $0.01/run, $1/global UTC month, 20,000 input tokens, 8,000 output tokens, three accepted runs/minute, one concurrent run, 60-second deadline. No paid request or new pilot budget is approved. Before a future test, explicitly approve a request count and maximum acceptable pilot spend. Any limit adjustment must be separately reviewed, documented with old/new values and reason, tested and approved; do not silently raise a cap to get past a failure.

Official model/pricing sources and assumptions: [Phase 4B assessment](MODEL-PRICING-ASSESSMENT.md). Pricing was reviewed 9 December 2026 and the code blocks requests after **8 January 2027** until reviewed. Refresh account availability, official rates and compatibility before any activation; do not rely on an old plan.

## 1. Review before activation

- [ ] Owner explicitly approves this bounded pilot, public/synthetic data transfer, request count, model and spend ceiling. Record approver/date and scope; this checklist alone is not approval.
- [ ] Use a local machine with Node 24.12+, this branch/commit and a private working folder. No public tunnel, shared preview or multi-user API. Backend host/origin checks are not authentication.
- [ ] Verify current official [model support](https://developers.openai.com/api/docs/models/gpt-6-luna), [pricing](https://developers.openai.com/api/docs/pricing), [Structured Outputs](https://developers.openai.com/api/docs/guides/structured-outputs) and [token counting](https://developers.openai.com/api/docs/guides/token-counting). Confirm `gpt-6-luna`, Responses API, reasoning `none`, strict JSON schema and count endpoint are supported for the actual API account/project.
- [ ] Account owner confirms API access, project permissions, billing/payment status and existing credits. Do not create a paid account, buy credits or change account limits implicitly. Consider a dedicated restricted project/key; inspect other usage on that account.
- [ ] Review provider data handling. `store:false` is not a zero-retention guarantee. Only the labelled synthetic fixture content may be used for this pilot; no credentials/confidential data in any free-text field.
- [ ] Confirm sufficient disk permissions/durability and a matching ledger identity. Reuse an existing authoritative ledger; do not reset it. If none exists and initialization is separately approved, keep live mode disabled and use `npm run ledger:init` once. Follow [configuration](API-CONFIGURATION.md).
- [ ] Inspect current usage/holds before testing. Reserve room for the full $0.024 happy-path maximum and any already-accounted usage. Stop if quotas/holds block execution; do not delete the ledger.
- [ ] Record `git rev-parse HEAD`, current model, prompt/payload hashes, fixture request hashes, expected limits and review rubric version. Keep expectations/answer keys separate from the model request.

## 2. Free preparation and baseline

```sh
npm ci
npm run check
npm run eval:validate
npm run eval:prepare
```

Optionally run `npm run eval:mock`. Its expected exit code is **1** because C's two conflict-pair probes expose the simulator's known semantic limitation. It is not a real-model evaluation. Review [fixture meanings and commands](../evaluation/README.md).

Generated files are under ignored `work/evaluation/`. Create a separate `work/live-evaluation/{A,B,C}/` folder for actual originals, exported reports, usage records and human review. Do not overwrite simulator baselines or one candidate with another. Review generated `live-test-plan.json`; do not send that file, full manifests, expectations or review answers to the model.

## 3. Conditions to enable — only after separate approval

- [ ] Put the approved API key in **server-only** `OPENAI_API_KEY` using ignored `.env` or the host secret environment. Never use `VITE_`, React, browser storage, JSON fixtures or Git. Do not paste keys into chat.
- [ ] Confirm configured limits and existing `AI_LEDGER_ID` match the authoritative file. Check the code's pricing expiry; an expired date requires a reviewed pricing update, not a date bypass.
- [ ] Confirm `var/AI_DISABLED` is absent **only after** the owner approves reopening live mode. Never remove a kill file without understanding why it exists.
- [ ] Set both `AI_ENABLED=true` and `AI_BILLING_APPROVAL=explicitly-approved` for this approved window, then start/restart `npm run server`. The shipped sample leaves both inactive; do not edit committed defaults to activate them.
- [ ] Start `npm run dev` in another terminal. Use exactly **http://localhost:3000/#/ai-workspace** (or the allowed 127.0.0.1 equivalent). Static production preview has no API proxy.
- [ ] Choose AI mode and **Check backend & usage**. Confirm backend ready, correct model, caps, current UTC usage/holds and available capacity. This status check is not a paid generation.

If the count endpoint or model/schema is unavailable, stop and disable. Do not switch models, drop schema constraints, remove citations or increase spending limits as an automatic fallback. A changed prompt/model is a distinct candidate/version needing review.

## 4. Execute sequentially, preserving exact inputs

For **A, then B, then C**, one at a time:

1. Export any personal/local draft first. Import **`work/evaluation/A/complete-draft.json`** (use B/C for subsequent cases) through **Local draft saving and complete backup**. Import replaces the current browser draft. The generated draft selects simulation initially for safety.
2. Verify product/three competitors, source IDs, labelled synthetic excerpts, dates and record counts: **16 / 2 / 8**. Do not edit them. Do not import the manifest containing expectations as evidence.
3. Select AI mode, check backend/usage, acknowledge off-device processing and click **Run AI-powered analysis once**. Use A as the compatibility smoke test. Confirm a completed AI-labelled result; a loading/error screen is not a successful case.
4. Export **AI JSON report** and save the untouched file as `work/live-evaluation/A/report.json`. Also export complete draft and Markdown if useful. Preserve any error/refusal and any available run ID; do not hand-edit the original report or pretend a repair was provider output.
5. Record displayed input/output tokens, conservative accounted amount and current backend monthly usage/holds. Retain the API usage receipt separately; the exported analysis report does not include a billing receipt or attest the original provider wire response. Recheck backend status; displayed earlier usage can be stale.
6. Run the offline checker:

```sh
npm run eval:check -- --scenario A --response work/live-evaluation/A/report.json --out work/live-evaluation/A/review
```

7. Open `review/evaluation.json` and `review/human-review.md`. A nonzero check exit blocks acceptance. Do not automatically re-run a paid case to obtain a passing answer. Explain the failure, preserve artifacts and request separate approval before another generation.
8. Complete all seven human scores and per-output questions against original excerpts. Apply [rubric gates](EVALUATION-RUBRIC.md). Check unsupported metrics/prices/features, scope, alternatives and fake conflict reconciliations even if every automated check is green.
9. Only proceed to the next case if the approved request allowance remains, no stop condition occurred and usage is understood. Run sequentially to respect concurrency and rate limits. No browser refresh/retry loop.

Three cases with one run each are a pilot only, not a reliability percentage. If repeatability tests are desired later, specify repetitions and approve their additional requests/cost separately. Do not reuse a generated response under a different fixture without request binding.

## 5. Inspect actual usage and handle failure safely

- [ ] UI receipt: record actual returned input/output token counts and the conservative accounted USD amount. It is an accounting estimate, **not an exact invoice**. The current UI does not show the run ID. To retain it, open browser Developer Tools → Network, select the successful local `/api/ai/analyze` request and copy only its response `runId`, `model` and `usage` fields into a private usage record. Do not save credentials, headers or unrelated traffic.
- [ ] Backend status: inspect current UTC month totals, outstanding/uncertain holds, remaining budget and active count before/after each run.
- [ ] In the owner's OpenAI usage/billing interface, filter by the dedicated project/key and time window where available. Account for reporting delay and other clients. Never infer a zero charge from a missing immediate dashboard row.
- [ ] Compare provider usage with ledger totals and the approved allowance. Keep raw evidence/prompts/credentials out of operational logs; usage records should be redacted.
- [ ] On timeout, disconnect, unreadable output or cancellation, assume a charge may exist. The full reservation may remain held. Do not expire/release it or reset the ledger just to continue.
- [ ] A server validation failure may prevent any analysis/report from being returned. Preserve the safe error code, scenario and timestamp; a failed request may have no returned run ID or usage receipt. Record the rejection as a failed case, not a missing-file success. Do not weaken validation or invent/correct a model response to obtain a report.
- [ ] A refusal or invalid result with valid usage may still be billed and accounted. A model/usage mismatch durably halts new requests. Stop and inspect; do not bypass the halt.
- [ ] On budget/rate/concurrency error, stop or wait as appropriate after inspecting status. Any new generation is a separately counted request. No automatic retry is enabled.
- [ ] On an unsupported claim, fake reconciliation, missing critical category or citation error, retain the failed output and review notes. A human correction is a separate artifact, not a successful model run.

## 6. Disable immediately after the approved window

1. Create the running-server kill file **`var/AI_DISABLED`** (`touch var/AI_DISABLED` on macOS/Linux; `New-Item var/AI_DISABLED -ItemType File` in PowerShell). It blocks new runs and requests in-flight cancellation within about 250 ms. Cancellation is best effort and not a refund.
2. Set **`AI_ENABLED=false`** and **`AI_BILLING_APPROVAL=not-approved`**, then stop/restart the backend. Keep the kill file until an explicitly approved reopening. Check status says unavailable; do not test disabling with another paid generation.
3. Preserve the authoritative ledger. Inspect any remaining holds/active reservations and reconcile manually before future changes. No reset/automatic hold release is provided.
4. Export needed local review artifacts and clear sensitive local drafts/downloads as appropriate. Provider-side key revocation/rotation is an account-owner action if desired, not an automatic action by this project.
5. Write a pilot report: request counts, completed/failed cases, actual tokens/usage, accounting holds, structural findings, human scores/comments, corrections, limitations and decision. No activation/deployment follows automatically from a passing pilot.
