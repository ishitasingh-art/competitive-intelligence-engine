# Visual QA baseline and concept verification

> Phase 6A · 10 December 2026 · Baseline v1.0.0 / `9b3faa0`; isolated research branch only. This is evidence for design review, not a production redesign or complete accessibility certification.

## Capture conditions

Fresh Chromium contexts, Linux system browser, reduced motion enabled. Canonical baseline is the **built Pages-mode static app**, served locally under `/competitive-intelligence-engine/`, not a screenshot from an unapproved redesign. Desktop 1440×1000; mobile 390×844. Additional layout inspection used 320/768px widths; finding-position measurement used height 900px. No existing private browser drafts were accessed. Workspace state captures use explicitly synthetic AsterDesk/RivalWorks notes; no website collection or model call.

First-pass development captures were replaced by Pages-mode captures to ensure the public simulation-only boundary is represented. The existing public app/release is unchanged. Loading/error screenshots deliberately delay/abort a local data chunk; they demonstrate existing recovery states, not an observed production outage or speed measurement.

## All available routes

| Route               | Desktop screenshot                             | Mobile screenshot                            | Full page height desktop / phone | Automated rule violations |
| ------------------- | ---------------------------------------------- | -------------------------------------------- | -------------------------------- | ------------------------- |
| `#/overview`        | [1440px](baseline/overview-desktop.png)        | [390px](baseline/overview-mobile.png)        | 2269 / 4775 px                   | 0 / 0                     |
| `#/benchmarking`    | [1440px](baseline/benchmarking-desktop.png)    | [390px](baseline/benchmarking-mobile.png)    | 2059 / 2514 px                   | 0 / 0                     |
| `#/positioning`     | [1440px](baseline/positioning-desktop.png)     | [390px](baseline/positioning-mobile.png)     | 2002 / 3974 px                   | 0 / 0                     |
| `#/opportunities`   | [1440px](baseline/opportunities-desktop.png)   | [390px](baseline/opportunities-mobile.png)   | 2086 / 2923 px                   | 0 / 0                     |
| `#/battlecards`     | [1440px](baseline/battlecards-desktop.png)     | [390px](baseline/battlecards-mobile.png)     | 1310 / 2646 px                   | 0 / 0                     |
| `#/recommendations` | [1440px](baseline/recommendations-desktop.png) | [390px](baseline/recommendations-mobile.png) | 1837 / 3879 px                   | 0 / 0                     |
| `#/ai-workspace`    | [1440px](baseline/ai-workspace-desktop.png)    | [390px](baseline/ai-workspace-mobile.png)    | 1535 / 2138 px                   | 0 / 0                     |

Fourteen route/viewport scans reported **zero WCAG A/AA violations in axe**, with **eight scans containing incomplete checks**. Incomplete does not mean pass. A representative benchmark scan flags `aria-prohibited-attr` at serious impact for `<div class="segmented" aria-label="Benchmark category">`: the generic container lacks an appropriate grouping role. This warrants a semantic grouping/screen-reader review in 6B; no production fix is made in 6A. Other incomplete checks also need manual inspection. Preserve useful existing behavior rather than treating “zero violations” as conformance.

Main page width stayed within the tested 1440/390px viewport. Extra 320/768px overview checks also had no document overflow. The benchmark table's contained horizontal scroll is intentional and is not a page overflow failure. These checks do not establish 200% text zoom, screen-reader usability, all browser support or complete WCAG conformance.

## Supporting state captures

- [Evidence desktop](baseline/evidence-desktop.png) / [mobile](baseline/evidence-mobile.png): SF-02 exact stored passage, source ownership/date and caveat. Escape returns focus to SF-02; native opening focus is the close button.
- [Empty workspace desktop](baseline/empty-desktop.png) / [mobile](baseline/empty-mobile.png).
- [Synthetic conflicting comparison](baseline/synthetic-conflict-desktop.png): fictional conflict remains visibly labelled, separate from commerce research.
- [Mobile navigation](baseline/navigation-mobile.png) and [no matching evidence](baseline/evidence-empty-mobile.png).
- [Local loading](baseline/loading-desktop.png) and [asset failure/retry](baseline/loading-error-desktop.png), induced only for state inspection.
- [Workspace evidence input](baseline/workspace-evidence-desktop.png) and [free simulated result](baseline/workspace-results-desktop.png), from labelled synthetic input in an isolated context.

There are 25 baseline screenshots. The normal route audit recorded no JavaScript page errors or runtime external requests; the separate public workspace network check recorded no `/api/` requests. External source links were inspected as references, not opened to fetch research during the frontend audit.

## Observable hierarchy evidence

The same existing procurement insight appears at these document positions in the baseline:

| Width (height 900) | Finding top, pixels | Document overflow |
| ------------------ | ------------------- | ----------------- |
| 320                | 3047                | 0                 |
| 390                | 2764                | 0                 |
| 768                | 2386                | 0                 |
| 1440               | 1340                | 0                 |

In concept A at 390×844 the finding heading spans approximately y=346–478px, placing it in the first viewport. This is a layout observation, **not** proof of attention, comprehension or a measured time saving. Concepts show subsets/alternate presentations of the existing content and are not functionally equivalent complete apps; do not claim a percentage improvement in usability or reading length.

## Isolated concept checks

| Concept   | Desktop / phone     | Reported page / evidence violations | Source focus return | Meaningful interaction                                                           |
| --------- | ------------------- | ----------------------------------- | ------------------- | -------------------------------------------------------------------------------- |
| Editorial | 1440×1000 / 390×844 | 0 / 0                               | 2/2                 | Reading mode toggles, citations inspect exact sources                            |
| Lab       | 1440×1000 / 390×844 | 0 / 0                               | 2/2                 | Adobe selection updates details; gap filter yields its two actual unknown fields |
| Cinematic | 1440×1000 / 390×844 | 0 / 0                               | 2/2                 | Next changes to another existing chapter; citations remain reachable             |

Six concept views plus six open-source-panel views were axe-scanned. No recorded JavaScript errors/external requests or page overflow. All six source-close checks restored focus to their trigger. Extra 320/768px checks on each direction had zero page overflow; computed transition durations under reduced motion were zero. Normal-motion choreography is not validated by those checks. Full keyboard traversal, screen readers, high zoom and comprehension still require human review.

The concepts are local HTML/CSS/JavaScript and one unchanged public fixture snapshot. They do not import production modules, third-party component source or network design services. Search/grouped source scope, persistent selection, live research and a report editor are **not** implemented by these prototypes. Production grouped sources/search and all existing features remain intact.

## Artifact/performance reference

Local output inventory (Python gzip, default compression level; sizes are not measured network transfer):

| File                          | Raw bytes | Local gzip bytes |
| ----------------------------- | --------- | ---------------- |
| `assets/commerce-Wz2XOqNa.js` | 32,701    | 10,518           |
| `assets/demo-Dkg0g_B4.js`     | 17,552    | 5,882            |
| `assets/index-Bf7kHMC_.css`   | 42,941    | 9,369            |
| `assets/index-DFZ6PiMG.js`    | 426,821   | 128,393          |
| `favicon.svg`                 | 295       | 212              |
| `index.html`                  | 872       | 470              |

No Lighthouse, field p75, LCP, INP or CLS result is claimed. Capture timings from a Cloud computer are not user-device performance evidence. The candidate library recommendations have no measured import-size benchmark because no packages were installed; measure those deltas only after an approved integration.

## Preservation and verification

Only `docs/phase6a/` is added. `src/`, `server/`, `config/`, validators, fixtures, tests, package/lockfile, licence, workflow and deployed release remain unchanged. The snapshot is an exact structural copy of the validated public-source commerce Project. Existing coordinates, IDs, excerpt strings, categorical confidence, priorities and research dates are preserved.

Existing verification rerun: **lint, TypeScript, 152 unit tests, ordinary build, formatting, offline fixture validation, Pages build and six-file artifact verification passed**. The existing Pages desktop/mobile acceptance suite also passed: **10 tests**, after closing the audit preview so the suite could start its own server. The 78-case local-workflow suite is retained unchanged; it was not rerun in this documentation-only phase. Final documentation links, code syntax, fixture-copy integrity and production-scope checks passed. No new tests replace existing assertions. No paid/live API, backend exposure, dependency installation or limit change occurs.

For reproduction, see the [hub commands](README.md#reproduce-captureschecks) and committed [capture/check helpers](tools/). Their failures should be distinguished from product behavior: the state/workspace helpers were corrected to use actual controls and the axe helper uses explicit browser contexts. This does not require changing the product.

## Human visual inspection and limits

Reviewed baseline overview phone, desktop positioning and mobile source inspector; inspected all three desktop concept captures and phone layouts. Observed risks: lab phone map competes with the narrative and should become supplementary; small prototype metadata needs a production minimum; presentation contrast does not make underlying research more certain. Keep the complete source/caveat available and test labels at zoom. These are expert judgments, not participant preference findings.

No target-user sessions, screen-reader session or formal accessibility audit took place. The quality rubric supplies planned tasks/thresholds, not retrospective invented scores. Phase 6B requires an approved direction, resolved data/branch assumptions and a preservation gate before any deployment.
