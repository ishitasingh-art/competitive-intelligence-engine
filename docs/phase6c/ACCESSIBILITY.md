# Accessibility and responsive review

## Methods

Rendered React UI was inspected in the shared browser, including presentation entry, chapter progression, exact source inspection, Escape dismissal and exit restoration. Screenshots were visually reviewed in addition to automated rules. Automated checks use the existing Playwright/axe dependencies and WCAG A/AA/2.1 AA tags; no rules are suppressed.

The available browser is Chromium. No screen reader, physical phone/tablet or Safari/Firefox session is claimed. Accessibility-tree inspection is not screen-reader certification.

## Navigation and focus

- Native buttons support Previous/Next, direct chapters, exit and evidence inspection. The phone chapter picker is a native select. Targets are at least 44px in the new presentation controls.
- Direct chapter navigation supports ArrowLeft/ArrowRight, Home and End only within its own group. No global arrow-key or scrolling takeover.
- Chapter changes focus the chapter heading and bring it into view with a 16px scroll margin. A short-viewport regression checks visibility.
- Escape closes an active Evidence Explorer before exiting Presentation Mode; native select behavior is respected. Source dismissal restores its original trigger.
- The normal workspace remains mounted and inert/hidden while presenting. A suspended workspace inspector retains its query/selection and cannot handle presentation Escape events.
- Exit restores the explicit entry button and original scroll context, including when entry was invoked as an accessibility action without first focusing the button.
- Native hash navigation leaves Presentation Mode and focuses the requested workspace module after it becomes visible.
- The desktop dock reserves space across both the chapter and masthead so the exit/project controls remain reachable. At narrow widths the original modal behavior and focus containment apply.
- A local error boundary handles an unavailable optional chunk without unmounting the workspace or unsaved AI form input.

## Native browser zoom

The review uses a fresh isolated Chromium profile with native browser zoom changed through Chromium settings. A physical 1440×1000 window has a 1440×913 content viewport; 200% reflows to 720×456 CSS pixels (DPR 2), and 400% to 360×228 (DPR 4). This is not CSS zoom, pinch scaling or a DPR-only substitution. Screenshots come from the native compositor to avoid screenshot clipping at zoom.

An initial pass found correctly focused headings below the short viewport. The verified fix scrolls the focused heading into view rather than pinning a toolbar over the text. All 12 final heading observations (six chapters at both levels) are focused and fully within the viewport. All 12 source-inspector checks open successfully with zero page-wide horizontal overflow, and both exit observations restore the entry button. See [native zoom observations](results/zoom.json) and the [gallery](SCREENSHOTS.md#native-browser-zoom).

## Contrast, motion and rendering

Local chapter tokens keep shared headings/body copy legible on the night surfaces; default Fieldnote colors remain unchanged outside Presentation Mode. Citations use a high-contrast accent. Interpretation, hypothetical impact, missing information and proposed metrics remain adjacent to their relevant records.

There is no chapter animation or autoplay. Existing control color/source transitions remain; reduced-motion rules suppress animations and transitions. Normal browser scrolling remains available and no fullscreen assumption is made.

Production screenshots include all six chapters at desktop, tablet and phone sizes, with source inspection. The production audit covers **40 states**: 18 researched chapter views, 18 corresponding source inspectors, plus synthetic boundaries and its conflict inspector at desktop/phone widths. There are **zero configured violations and zero incomplete checks**. Normal capture measurements and native zoom record zero page-wide overflow. [Research-state results](results/production-accessibility.json), [synthetic-state results](results/production-accessibility-synthetic.json).

## Development findings resolved

1. Shared typography initially inherited dark ink on night chapters: fixed with scoped ink/muted tokens, without changing workspace colors.
2. The third workspace action overflowed the phone row: fixed with two action columns and a full-width presentation entry row.
3. High-zoom chapter focus was below the viewport: fixed with nearest scrolling and a visible outline margin.
4. A desktop source dock covered the exit control: fixed by reserving space for the entire presentation, with a regression asserting the exit button’s hit-test location and direct usability.

Automated success and screenshot inspection do not prove universal contrast, comprehension or assistive-technology usability. Follow up with a screen-reader and physical-device session before a future deployment of this branch.
