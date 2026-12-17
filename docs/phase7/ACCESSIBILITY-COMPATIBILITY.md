# Accessibility and browser compatibility

## Scope and limits

Testing combines actual production React rendering, a shared-browser seven-route walkthrough, keyboard assertions, native zoom, production axe scans, source-dialog inspection and responsive captures. Automated scan results are not accessibility certification, and matching a small browser matrix does not establish universal compatibility.

| Environment                              | Actual scope                                                                                                                                                                                           | Status                                                                                                                                                                    |
| ---------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Chromium, Linux                          | Entire existing regression suite plus added scenarios; desktop and Pixel 7 emulation. Built Pages acceptance, responsive captures, axe, native zoom, reduced motion and manual shared-browser journey. | See final counts in [VERIFICATION.md](VERIFICATION.md).                                                                                                                   |
| Official Playwright Firefox 159.0, Linux | Eight release scenarios at 1440×1000 and 390×1000, on the production Pages build, without a backend.                                                                                                   | See retained [browser summary](results/compatibility.json); **14/16 passed, 2 scan cases failed with page crashes**; not the entire Chromium suite.                       |
| Official Playwright WebKit 27.2          | Browser downloaded, startup attempted.                                                                                                                                                                 | **Blocked before application testing**: missing GTK4, Graphene, HarfBuzz ICU, Manette, Hyphen and GLESv2 libraries. Neither 16 configured cases nor a download is a pass. |
| Actual Safari/macOS/iOS                  | No suitable host/device.                                                                                                                                                                               | Not tested; Playwright WebKit would still not replace actual Safari/device testing.                                                                                       |
| Screen reader                            | No suitable installed reader/speech stack available.                                                                                                                                                   | Not conducted. DOM/accessibility tree inspection is not a screen-reader test.                                                                                             |
| Physical phone/tablet                    | No attached device/testing service available.                                                                                                                                                          | Not conducted. Responsive viewports and touch emulation are laboratory checks.                                                                                            |

No unsupported browser-security flags or forced library substitution were used to obtain Firefox/WebKit coverage. Firefox worked in the permitted execution context with a writable official browser profile; WebKit's missing host dependencies remain explicit. No application dependency was added.

## Reproducible Firefox scan failure

The quiet sequential run retains two failures: the all-route accessibility scenario crashes the page during AI Workspace axe analysis at both widths. This also occurred under the earlier concurrent run. An isolated probe renders the form and successfully fills a public/synthetic test value, then reproduces the scan-triggered page crash on **both accepted baseline and candidate**. See [paired probe](results/firefox-axe-probe.json). This is not established as a readiness-change regression or an ordinary user-flow crash, but its browser/axe/host cause remains unresolved. No rule was removed and no browser protection was disabled to produce a green report. The other seven scenarios pass at both widths.

The primary guided demonstration recommendation is Chromium. Firefox's successful flows are useful evidence, not a complete compatibility/accessibility pass. R0 records follow-up on a second supported host.

## Keyboard, dialogs and restoration

The compact navigation is now explicitly dismissible, traps Tab/Shift+Tab among visible controls, makes the underlying application inert and locks body scroll. Escape returns to the menu after inertness is removed. Widening to desktop removes modal state and releases the application. The active route receives visible drawer focus, including at native zoom.

Methodology & trust returns focus to its visible opener. From the compact drawer that means the menu, rather than an off-screen sidebar button. If the opener becomes hidden after resizing, main content receives focus. Native dialog cancellation follows the same controlled close path.

Presentation Escape applies to its masthead as well as chapter content; native selects and an open source dialog retain their own Escape precedence. A regression confirms that exiting does not toggle the hidden workspace's reading state. Existing tests cover chapter arrows/direct selection, source-scope/query suspension and restoration, original company/GTM context, optional chunk failure and unsaved workspace input.

The shared-browser review followed the actual navigation controls through the briefing, comparison, company selection, opportunities, battlecards, GTM and presentation, then checked the public AI Workspace's disabled live mode. It also reproduced a stale chunk failure across a local rebuild: Return restored the selected Content recommendation; a fresh load restored first presentation entry. This is recorded as recoverable operational risk R4.

## Explicit production scans and visual review

Seven routes at 1440, 768 and 390 CSS pixels produced **21 Chromium axe scans: zero configured violations, zero incomplete checks, zero page-wide overflow**. Raw rule/target results are retained in [visual-accessibility.json](results/visual-accessibility.json). Existing full-suite assertions additionally inspect selected landscape/gap, reading, workspace result and presentation/source states; the 21 count does not pretend to aggregate all their scans.

The actual desktop journey and representative desktop/tablet/phone captures were visually inspected for hierarchy, long labels, navigation orientation, comparison scrolling, source-pane boundaries and reading density. Focus and source behavior were checked through interactions, not inferred from screenshots. The gallery preserves before/after states and native-zoom captures; 78 images include the paired Firefox form probe.

## Native zoom, reflow and long content

Native Chromium settings at **200% and 400%** were confirmed in isolated profiles. Recorded CSS viewports were 720×456/DPR2 and 360×228/DPR4, rather than CSS `zoom` or a device-scale-only approximation. All seven workspace routes, compact active-link focus, GTM reading disclosure focus and all six presentation chapters/source dialogs were checked. Chapter headings remained focused and visible; exit focus restored; recorded document-wide overflow was zero.

The benchmark table intentionally scrolls horizontally inside its labelled comparison region; that is distinct from page-wide overflow. Long research-boundary lists, source excerpts/URLs, next-step recommendations, lower-page reading controls and narrow modal source inspection retain scrolling. Captures show real long content rather than abbreviated replacement fixtures. See [workspace zoom observations](results/zoom-workspace-after.json), [presentation zoom observations](results/zoom-presentation.json) and [gallery](SCREENSHOTS.md).

Reduced-motion contexts disable the existing transitions/animations covered by the suites; no new animation was added. This is not a test of every possible OS preference/browser combination. Touch software emulation does not establish physical target comfort or mobile screen-reader behavior.

## Release follow-up

Run the configured WebKit scenarios on a supported host, then manually verify Safari/macOS/iOS cold presentation entry, native selects, source modal scrolling, Escape/close and restoration. Test NVDA with Firefox/Chromium and VoiceOver with Safari: landmarks/headings, control names/states, dialog announcements, source/selection updates, inert background, error recovery and return focus. Test a real phone/tablet in portrait/landscape and browser text enlargement. Record exact versions and observed results; address actual failures before making support claims.

The [risk register](KNOWN-ISSUES.md) separates these outstanding checks from verified fixes. A portfolio demo may be explicitly limited to tested browsers, with owner acceptance of remaining risks. Do not describe the product as accessibility-certified or Safari-validated.
