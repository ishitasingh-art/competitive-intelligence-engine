# Firefox accessibility-scan investigation

## Established observations

Official Playwright Firefox 159.0/revision 1572 is used with its normal protections, sequential contexts and unchanged WCAG 2 A/AA + 2.1 AA axe tags. The accepted Phase 7 artifact is frozen separately from the candidate. Phase 6C `0f3e7a8` also reproduces the failure. No rule or existing test was disabled, no dependency/browser update was substituted and no JavaScript/DOM diagnostic control is represented as release acceptance.

- The running AI Workspace crashes a native content process during scanning; ordinary rendering/form interaction succeeds beforehand. Phase 7's 14 normal-flow Firefox scenarios passed.
- Direct `axe.run` in the page also crashes: the failure is **not exclusive to AxeBuilder's frame/result-merging wrapper**.
- Plain input/textarea/disabled-option controls pass. Focus and typing alone are insufficient to reproduce it.
- A static copy of the full rendered markup/CSS without the application scripts passes when untouched; typing into its product-name input reproduces a crash. Application React execution is therefore **not necessary** for that reproduction.
- Blurring the running app before scanning does not solve it. A cloned root and a static heading-focus control pass the unchanged scan in corrected explicit contexts.
- Native stderr records signal 11. Sequential reproduction and zero recorded cgroup OOM kills weaken a simple concurrent-resource-exhaustion explanation. They do not rule out native memory, font/layout, DOM-state or host/build interactions.

| Factor                 | Evidence permits this conclusion                                                                                                                                                     |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Application rendering  | Normal UI interaction and several static controls succeed; rendering alone is not sufficient to explain the crash.                                                                   |
| Accessibility scanning | Running the scan is the reproducible trigger in affected cases; no rule was suppressed to locate it.                                                                                 |
| Playwright/AxeBuilder  | Direct in-page axe also crashes, ruling out a wrapper-only explanation. A stock non-Playwright Firefox comparison is unavailable, so Playwright/build interaction is not eliminated. |
| Firefox                | Content-process signal 11 is observed; the exact native fault and engine responsibility are not established.                                                                         |
| Host                   | Specific library/font/build interaction remains possible; no second host or symbolized native stack is available.                                                                    |
| Resources              | Sequential failures and zero recorded OOM kills do not support concurrent exhaustion as the sole cause; they do not exclude every memory/state issue.                                |
| Interaction            | Typed static DOM can fail while untouched/static-cloned DOM passes. This narrows investigation to scanner/native page state without proving the responsible operation.               |

## Interpretation

The evidence points to an interaction between the scanner and Firefox's native handling of particular form/DOM state in this page/context. It does **not** establish the exact rule, native call, engine defect or host-library cause. Static controls differ in native input state, not just React metadata; the clone result must not be reported as proof that React is at fault. The simple controls and other working routes rule out “all Firefox rendering is broken.” A crash during direct axe execution also does not prove axe alone is responsible: valid script can expose a native browser defect.

We have no second supported host, native symbolized stack or actual Firefox/Safari device lab to confirm causality. Changing CSS/form behavior or browser protection flags without that evidence would be speculative. Root cloning is a diagnostic control that detaches/reset native DOM and React state, not an acceptable application fix. Neither cloning, static HTML nor blurring was substituted into acceptance tests. No scan suppression or product workaround was applied.

## Reproducibility and retained failures

`tools/firefox-controls.mjs` runs accepted/candidate, plain, static, typed-static, root-clone and direct-axe controls sequentially. Use the existing official browser cache; Firefox requires the permitted execution context with a writable profile. Keep both loopback static artifacts available. Capture `DEBUG=pw:browser` stderr as well as the JSON. [Raw native output](results/firefox-native-output.txt.gz) and a [signal summary](results/firefox-native-summary.txt) are retained. Retained intermediate probes show the investigation, including failures.

Two early diagnostic harness issues are explicitly retained: an incorrect heading locator timed out, and two controls initially used `browser.newPage()` where AxeBuilder requires an explicit context. Corrected controls were rerun; those harness errors are not native crashes, accessibility violations or acceptance-test passes. No assertion was changed in the existing regression suite.

The final compatibility report and final control JSON distinguish current passes from crashes. The residual issue remains a Firefox compatibility/accessibility gate requiring follow-up on a second supported host. It does not invalidate Chromium results or justify claiming universal compatibility.
