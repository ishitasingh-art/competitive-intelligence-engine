# Verification and preservation

## Post-change suites

The production change is complete before the final suites: one reusable UTC date formatter in `src/lib/analysis.ts`, with unchanged options/date parsing. Existing assertions and analytical outputs were not weakened or edited.

| Suite                                    | Result                                                                                                                                                                                 |
| ---------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `npm run check`                          | Lint, TypeScript, **177 unit/integration tests across 13 files**, production build passed.                                                                                             |
| Full `npm run test:e2e -- --workers=2`   | **180/180 passed**, no retries, 11.2 minutes. Desktop and Pixel 7 Chromium emulation.                                                                                                  |
| Full `npm run test:pages -- --workers=2` | **12/12 passed**, 50.2 seconds, built project subdirectory without a backend.                                                                                                          |
| Pages build and static verifier          | Nine allowlisted files; runtime notices, exact base and API/server/credential-marker rejection retained.                                                                               |
| Additional browser matrix                | **30/32 passed**: Chromium 16/16; Firefox 14/16 with the same two scan crashes, no skips/retries. [Current cases](results/compatibility.json). Configured WebKit cases are not passes. |
| Focused native controls                  | Full/typed/direct-axe crashes and passing controls retained with original harness errors, not converted into green acceptance results.                                                 |
| Additional zoom/semantics/target checks  | See [accessibility report](ACCESSIBILITY-VALIDATION.md) and raw results; no screen-reader/device certification.                                                                        |
| Offline evaluation                       | Existing A/B/C fixture validation and request preparation only; no model execution or provider calls.                                                                                  |

The three added unit tests protect repeated UK/UTC and leap-day labels, invalid-date rejection and byte-identical reports. Expected SHA-256 digests and byte lengths came from actual exports of the frozen `87520f9` artifact, before editing. They are independent of the candidate report helper's implementation.

## Preservation evidence

`tools/check-preservation.py` compares the exact accepted baseline with the final branch. Research data, schemas, AI/draft/privacy/export support, server, provider/configuration, dependencies/lockfile, evaluation, deployment workflows and MIT licence remain unchanged. Inside `analysis.ts`, everything **outside the date-formatting helper block is byte-identical**; coverage/calculations/filtering/report generation are preserved. Original test files are unchanged, and no existing assertion was removed.

The final [preservation report](results/preservation.json) also records a bounded tracked-text credential scan and local release-link check. These do not guarantee all-secret detection or external URL freshness. Raw traces use isolated public/synthetic contexts; no credentials or confidential research were loaded. No package, dependency, billing cap or ledger change occurred.

The static artifact remains nine files. Accepted/candidate gzip totals are 178,022/178,024 bytes (+2), with raw size +12 bytes. See `results/bundle.json`. No report/data/source-excerpt alteration accompanies the formatter change.

## What failed or remains untested

Native Firefox scan failures are investigated and retained, not hidden by the green Chromium suites. WebKit still cannot start for lack of host libraries; actual Safari, screen-reader and physical-device tests are unavailable. These are distinct from software contract passes and human validation.

Exploratory diagnostic harness errors (one incorrect heading locator and two implicit browser contexts) are preserved and explicitly corrected; they are not product defects or native-crash evidence. The final controls use explicit contexts and unchanged scan rules. Performance includes mobile trace regressions alongside modest untraced source-opening improvements; no universal speed-up claim.

Offline `eval:mock` has the previously documented intentional Scenario C semantic-conflict gap; this phase does not call a real model or reinterpret structural citation validation as quality approval. The new analytical review is AI-assisted and found semantic support gaps despite valid IDs. No participant or business result was fabricated.

## Completion boundary

Only `phase-7b-final-validation` is pushed for review. Main, existing release and prior branches/history are preserved. No merge, tag, workflow dispatch, deployment, paid AI or public backend. Future publication requires approval of the final SHA and the [remaining risks](REMAINING-RISKS.md).
