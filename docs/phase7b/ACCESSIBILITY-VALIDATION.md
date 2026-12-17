# Additional accessibility validation

## What was actually checked

- **Fresh Chromium axe:** seven researched routes at 390×844 plus the native Evidence Explorer modal: **eight scans, zero configured violations, zero incomplete checks** for WCAG 2 A/AA + 2.1 AA tags. The complete post-change regression and production matrix also run their existing configured scans. These are not WCAG certification or comprehensive manual review.
- **Native 200%/400% zoom:** all seven routes and six presentation chapters/source dialogs at each level. Thirty-eight recorded rows plus assertions verify page-wide reflow, active drawer-link focus/background inertness, Escape/menu restoration, visible focused chapter titles, native source modal semantics and restored exit focus. Confirmed CSS viewports are 720×456/DPR2 and 360×228/DPR4. Benchmarking's labelled internal table scroll is intentional and distinct from document overflow.
- **Reduced motion:** native-zoom contexts use the OS preference emulation; all recorded presentation transition durations are `0s`. No animation was added.
- **Dialog semantics:** Chromium's accessibility tree exposes role `dialog`, name `Evidence library`, `modal: true` and its heading relationship. The close control receives focus; Escape restores the opener. This verifies browser semantics, **not spoken announcements**.
- **Long content and reading order:** the final researched boundaries chapter, source excerpts/URLs, original recommendations and source-group inspection remain navigable. Headings, labelled sections and DOM order support interpretation; no independent screen-reader reading-order test is claimed.

## Agent-operated interactive browser review

An additional shared Chrome desktop walkthrough selected the researched project and Content recommendation, keyboard-activated Reading Mode and scoped evidence, Tabbed from close to search, then used Escape. After the existing close transition completed, focus returned to the strategy source opener and Reading Mode remained active. The source's literal excerpt, date, attribution and limitations were visible.

Keyboard entry to presentation focused its first heading. Advancing a chapter and using Escape on the presentation masthead returned to the Present intelligence button with Reading Mode still active and **Publish a buyer-owned commercial checklist** still selected. Visible focus outlines were inspected on search and the presentation opener. This is agent-operated interactive inspection, not a participant usability study or screen-reader session. The full suite supplies broader route/state coverage; this single manual journey does not represent every combination.

## Touch target findings

The whole-document DOM geometry inventory identifies primary header/action buttons around 42px high, some secondary actions at 38px, a 34px confidence selector, a short disclosure summary and small native checkbox/file widgets. Some targets fall below a 44px comfort guideline. Bounds alone do not measure effective label activation areas, spacing exceptions, finger accuracy or WCAG 2.2 compliance; the inventory also includes keyboard-revealed/inline controls such as skip and attribution links.

These are remaining touch-usability opportunities, not established failures of the configured 2.1 AA scans. Review effective label/spacing areas and real-phone comfort before broader mobile usability claims. No speculative global CSS expansion/redesign was made while changing only the measured formatter hot spot.

## Limits and retained helper failure

Actual screen-reader/speech and physical-device tools are unavailable on this Linux host. Safari/VoiceOver and real touch tests remain outstanding. Neither AX-tree semantics nor emulation is a substitute.

The first zoom helper stopped on strict equality of `4` versus Chromium's stored `3.9999999999999996`. The failure is retained. Only that new helper's floating-point comparison was corrected to 10-decimal-place tolerance; actual dimensions/DPR and all focus/overflow/modal assertions remain checked. No product change or weakening of existing tests was used to obtain a pass.

[Raw native zoom](results/native-zoom-accessibility.json), [DOM/AX/axe observations](results/accessibility-inspection.json), [retained initial helper error](results/native-zoom-initial-harness-error.txt) and [host availability](results/host-capabilities.json) provide the evidence. No new screenshot gallery was generated; established Fieldnote CSS/layouts are unchanged.
