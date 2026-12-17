# Final regression and verification

## Final candidate results

The clean install used the committed lockfile, Node **24.22.3** and npm **11.19.1**, with an explicitly writable workspace npm cache. No dependency or spending-limit changes were made. Source changes were complete before the final suites below; later work adds review documentation/measurement helpers and normalizes one extra EOF newline in the distributed notices. After that normalization all 174 unit/integration tests and the Pages build/verifier passed again; [SHA-256 comparison](results/functional-artifact-hashes.json) confirmed all eight functional artifacts unchanged, preserving the applicability of the full browser/Pages results.

| Check                                                      | Actual result                                                                                                                                                                                  |
| ---------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `npm ci` with workspace cache                              | Passed; lockfile unchanged. Default-cache attempt failed before the successful clean install.                                                                                                  |
| `npm run check`                                            | Passed: lint (zero warnings), TypeScript, **174 unit/integration tests** across 12 files and production build. Includes one added runtime-notice regression.                                   |
| Complete `npm run test:e2e -- --workers=2`                 | **180/180 passed**, no retries, **9.9 minutes**, Chromium desktop and Pixel 7 emulation. Original 164 cases plus 16 added readiness cases.                                                     |
| `npm run build:pages` / static verifier                    | Passed; **nine allowlisted static files**, exact project-prefixed assets, runtime notices present, no rejected API/server/credential markers.                                                  |
| Complete `npm run test:pages -- --workers=2`               | **12/12 passed**, no backend, built repository subdirectory.                                                                                                                                   |
| Additional production Chromium scenarios                   | **16/16 passed** in the quiet sequential compatibility run, 1440/390 widths. These overlap the added development scenarios; do not count them as distinct feature coverage.                    |
| Additional production Firefox scenarios                    | **14/16 passed; two scan cases failed with page crashes.** Both widths fail during AI Workspace axe analysis. No suppression, retries or passing compatibility claim.                          |
| WebKit/Safari                                              | WebKit startup blocked by missing host dependencies; actual Safari unavailable. No application-case passes.                                                                                    |
| Explicit production route accessibility audit              | **21 scans**, seven routes × three widths: zero configured violations, zero incomplete checks and zero page-wide overflow. Chromium WCAG 2 A/AA + 2.1 AA axe configuration; not certification. |
| Native Chromium 200%/400% zoom                             | Seven routes, six chapters and source dialogs checked: zero recorded page-wide overflow, visible focused chapter headings and restored exit focus.                                             |
| `npm run format:check`                                     | Passed; release-doc/tool formatting additionally checked before completion.                                                                                                                    |
| Offline `eval:validate` / `eval:prepare`                   | A/B/C fixtures validated and requests prepared locally; no model/provider call.                                                                                                                |
| `npm audit --json`                                         | Zero reported vulnerabilities across the locked dependency graph at review time. Registry advisory scan is not a security guarantee.                                                           |
| Protected paths / original tests / bounded credential scan | No changes to protected paths or original 23 test files, no matching tracked credential/private-file patterns. Local README/release-document targets checked; see integrity results.           |

[Machine-readable verification](results/verification.json), [full successful Chromium case list](results/regression.txt), [Pages case list](results/pages-regression.txt), [additional browser results](results/compatibility.json), [dependency audit](results/dependency-audit.json) and [integrity results](results/integrity.json) retain the evidence. Performance results are separate in [PERFORMANCE.md](PERFORMANCE.md).

## Meaningful added behavior coverage

Eight scenarios run in both development Chromium profiles and the additional production browser matrix:

1. Compact drawer keyboard containment, Escape, inert background and widening cleanup.
2. Methodology dialog restoration after drawer/banner entry and breakpoint changes.
3. Finding → exact source → competitor selection → opportunity/GTM filtering → presentation → restored selection, with byte-for-byte original commerce report export.
4. Presentation-masthead Escape preserving hidden workspace reading mode.
5. Original synthetic conflict/exact excerpt and researched missing-evidence/limitations preservation.
6. Seven routes, long final chapter, configured accessibility, reflow and source-dialog return focus.
7. Required-field project creation with clearly synthetic evidence, free rule simulation, browser restoration, export and public live-mode restrictions.
8. All six chapters' citations, source Escape precedence, reduced motion, narrow reflow and safe exit focus.

The notice test compares original MIT and every installed runtime licence/version with the distributed text. The Pages verifier retains its API/key/server rejection rules while allowing only the one additional exact notice filename. None of the old assertions was weakened to accommodate a change.

## Failures, investigation and testing limits

An earlier full run competed with multiple browser audits, hit a presentation scan timeout and was interrupted. It is **not** counted as a completed pass. The complete quiet rerun above passed all 180 cases, including that accessibility case. Early new-test harness errors were corrected (opening the existing gap disclosure, awaiting lazy presentation entry and providing required form fields); the application was not changed to bypass validation.

Firefox remains a genuine open result: both concurrent and quiet sequential compatibility runs yielded 30/32 overall passes, with the same two Firefox scan crashes. An isolated probe confirms normal form input before the scan and reproduces the crash on **both accepted baseline and candidate**. Native browser logs report a content process exiting on signal 11. This does not establish the underlying cause or universal Firefox failure; it is an unresolved compatibility/tooling gate, not a green scan.

WebKit was downloaded but could not launch because the host lacks six system libraries. No unsupported workaround was applied. Screen-reader, physical-device and real-user sessions were not conducted. They remain explicit release risks, not inferred passes from Chromium or axe.

The simulator's known semantic-conflict limitation remains: `eval:mock` intentionally has an existing Scenario C gap and is not a real-AI quality gate. Structural citation validation is not a human reasoning score. Provider compatibility, costs and live model quality remain outside this unpaid static release review.

## Workflow and deployment integrity

Official action manifests were inspected: checkout v7, setup-node v7, configure-pages v6.0.0 and deploy-pages v5 use Node 24. Upload-pages-artifact v5.0.0 is composite and pins upload-artifact v7.0.0, also Node 24. The earlier Node 20 action warning is already addressed in the accepted configuration; no workflow change was necessary. [Recorded official URLs/runtime checks](results/workflow-runtimes.json).

Main remains the earlier published release; no merge, tag, workflow dispatch, deployment or paid execution occurred. A qualifying future main merge can trigger deployment, so approval must precede it. Original MIT attribution, earlier branches and history are retained.
