# Accessibility and responsive review

## Verified toolbar fix

Repeated the Phase 6B.3 strategy audit without changing rule coverage: both curated projects × two strategy routes × four widths (1440, 768, 390, 320) × expanded, reading and source-inspector states = **48 states per artifact**.

| Result                                                  | Baseline `4808fe8` | Refined branch |
| ------------------------------------------------------- | ------------------ | -------------- |
| Automated WCAG A/AA/2.1 AA violations                   | 0                  | 0              |
| Incomplete rule results                                 | 36                 | 0              |
| Nodes in incomplete results                             | 62                 | 0              |
| Page-wide overflow / runtime errors / external requests | 0 / 0 / 0          | 0 / 0 / 0      |

The 36 incomplete results were contrast checks involving `bgOverlap` / obscured elements. Citations and reading copy could scroll beneath the sticky toolbar. The toolbar now remains in document flow, with a second exit at the end of reading mode and Escape retained. No axe rules or elements were excluded. [Raw before](results/before-accessibility.json), [raw after](results/after-accessibility.json).

A controlled scroll places interpretation text about 30px below the viewport top: the baseline toolbar occupies the text’s hit-test location, whereas the refined toolbar does not. [Before/after screenshots](SCREENSHOTS.md#toolbar-and-navigation) and [interaction observations](results/interactions.json) accompany this check. This is a confirmed overlap fix, not a claim that every contrast question has been manually certified.

## Seven routes and AI states

The seven default routes at three widths (1440, 768, 390), plus AI evidence, simulated results and its source dialog at those widths, produce **30 states: zero violations, zero incomplete checks and zero document overflow**. See [raw route/state results](results/after-routes-accessibility.json). The initial additional 320px checks of Battlecards, AI Workspace and GTM were also clear; the preserved full suites exercise further empty, recovery and selected states.

A full-suite check caught a real contrast regression in bold information-note labels on the new warm background. The inherited legacy color was replaced with Fieldnote ink. This was corrected in product CSS; the existing assertion was retained. The matrix also uses warm Fieldnote surface, baseline tint, rules and text tokens.

## Native 200% and 400% zoom

Used an isolated Chromium profile and native browser default zoom through Chromium’s own settings API. The physical window was 1440×1000; its content viewport was 1440×913. At 200%, CSS viewport was 720×456 with DPR 2; at 400%, 360×228 with DPR 4. This is browser reflow, not CSS `zoom`, pinch scaling or substituting `deviceScaleFactor`.

All seven routes were exercised at both levels. Document-level horizontal overflow was zero. The benchmark table retains its own scroll area rather than shrinking text or flattening table semantics. Representative Battlecards, AI form and reading controls were visually inspected from compositor captures. [Zoom captures](SCREENSHOTS.md#native-browser-zoom), [before observations](results/before-zoom.json), [after observations](results/after-zoom.json).

At baseline 400%, opening navigation focused the current link below the short viewport (GTM: y≈550–614 in a 228px viewport). The refinement scrolls that focus target into view. All 14 refined zoom navigation observations were focused and visible within a 1px fractional layout rounding tolerance. The same behavior has a short-viewport regression check.

## Keyboard, scrolling and motion

- Entry and end-of-reading controls use native buttons. Finish reading and Escape return focus to a visible entry control; selection and expanded disclosures remain intact.
- Source dialog Escape takes precedence over leaving reading mode. Existing focus traps, restoration and modal/nonmodal breakpoint behavior remain covered by the original browser tests.
- Tablet/phone drawer opens on the current route. Escape restores its trigger; route selection closes it. Reduced-motion observations at 768, 390 and 320 report a zero-second sidebar transition.
- The drawer’s visibility no longer transitions: delayed visibility made the first focus attempt fail. Only its existing transform transition remains, and reduced-motion rules disable it.
- Source/icon/segmented controls and AI inputs use a 44px minimum where refined. This is not a claim that every inline text link is 44px.
- Loading, empty, recovery and no-results behavior remain tested by the original suites; the new delayed-data test checks a stable banner and a footer below the initial viewport.

## Limits and outstanding human review

The available environment supported isolated Chromium, keyboard automation, native browser zoom and manual visual inspection of browser captures. Shared desktop control tools were unavailable. No screen reader, physical touch device, Safari or Firefox session was performed. Contrast scans, accessible-name checks and simulated mobile contexts do not certify accessibility or replace assistive technology and human usability testing.

Before a future public release of this branch, review the drawer, matrix scrolling, long source excerpts and full reading flow with a screen reader and a physical phone/tablet. Keep these limitations separate from the verified fixes above.
