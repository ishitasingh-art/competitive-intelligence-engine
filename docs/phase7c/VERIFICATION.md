# Validation and test results

Candidate based directly on accepted `01c3f4b`; verification performed 17 December 2026 UTC after the three content corrections. No real model execution, billing activation, workflow dispatch or deployment.

| Check                                            | Result                                                                                                                                                                                             |
| ------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `npm run check`                                  | Passed lint, TypeScript, **179 unit/integration tests across 14 files** and production build.                                                                                                      |
| `npm run test:e2e -- --workers=2`                | **180/180 passed**, desktop and Pixel 7 Chromium emulation, **11.6 minutes**. Full existing suite, no retries/skips.                                                                               |
| `npm run build:pages`                            | Passed build and static verifier: nine allowlisted files, project-prefixed assets, no API/client-server/credential markers.                                                                        |
| `npm run test:pages -- --workers=2`              | **12/12 passed**, desktop/mobile Chromium, **50.7 seconds**, no retries/skips.                                                                                                                     |
| `npm run eval:validate` / `npm run eval:prepare` | Passed existing synthetic A/B/C schema validation and offline request preparation; no provider execution.                                                                                          |
| `npm run format:check`, final lint               | Passed. New Phase 7C documents/helper also receive an explicit Prettier check.                                                                                                                     |
| `node docs/phase7c/tools/check-preservation.mjs` | Passed complete project comparison after reversing only the three approved strings; protected implementation paths, evidence register, metadata and original report digest expectations preserved. |

Browser commands use `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH=/usr/bin/chromium`. No additional browser matrix, performance loop, screenshots or broad research refresh was needed for these bounded text changes.

## Targeted coverage and interpretation

Two new tests in `tests/evidence-corrections.test.ts` check corrected values, original reference arrays, evidence ID existence, direct-support company ownership, the reviewed retained passages and corrected report wording. These are deterministic regression contracts, **not proof of semantic support, vendor capability, strategic correctness or human verification**. See the [limited semantic-review checklist](SEMANTIC-REVIEW-CHECKLIST.md).

The existing export regression retains its historical hashes/byte lengths. For the commerce report only, it reverses exactly the three authorized wording replacements before comparing with that original digest. The actual corrected report has changed contents, **34,759 → 34,707 bytes**; no byte-identical claim is made. The synthetic report retains its original direct digest expectation. [Preservation results](results/preservation.json) and [exact export changes](results/export-changes.txt) document the exception.

## Limitations carried forward

Phase 7B's Firefox scan crashes, unavailable WebKit/Safari, real screen-reader/physical-device testing and human usability validation are not retested or resolved here. Chromium automated passes are not accessibility certification. The known offline mock Scenario C semantic-conflict gap remains documented; structural fixture validation does not turn it into a pass. Existing non-fatal upstream Rollup annotation warnings remain unchanged. No dependency or test-rule suppression was introduced.

This phase's source review is AI-assisted inspection of public vendor HTML, not independent product testing or a full analytical re-audit. Only the three flagged statements and relevant cited records were investigated.
