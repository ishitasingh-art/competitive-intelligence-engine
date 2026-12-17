# Before-and-after experience review

Before: the approved Phase 6B.1 production Pages artifact, commit `7b0a2d8`, matching its documented bundle manifest. After: Phase 6B.2 local production Pages artifact. Both use unchanged fixtures, system fonts and Chromium with reduced motion. The comparison uses **1440×1000 desktop, 768×1000 tablet and 390×1000 phone**; source-modal and touch tests also cover the 390×844 phone context.

[Comparison gallery](comparison.html). GitHub shows HTML source; serve this documentation locally to view the gallery. Each image link below opens the screenshot directly.

## Matching overview states

Positioning uses the researched commerce project with its original Salesforce baseline. Benchmarking uses the synthetic project with the original **Show evidence gaps** comparison-table checkbox enabled. The new explorer is appended below that unchanged table, so the full-page captures reveal the new section. These are matching entry states; the after images do not manufacture a baseline interaction that did not exist.

| View                    | Before                                                                                                     | After                                                                                                    |
| ----------------------- | ---------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| Desktop positioning     | [Viewport](captures/before-positioning-1440-viewport.png) · [Full](captures/before-positioning-1440.png)   | [Viewport](captures/after-positioning-1440-viewport.png) · [Full](captures/after-positioning-1440.png)   |
| Tablet positioning      | [Viewport](captures/before-positioning-768-viewport.png) · [Full](captures/before-positioning-768.png)     | [Viewport](captures/after-positioning-768-viewport.png) · [Full](captures/after-positioning-768.png)     |
| Phone positioning       | [Viewport](captures/before-positioning-390-viewport.png) · [Full](captures/before-positioning-390.png)     | [Viewport](captures/after-positioning-390-viewport.png) · [Full](captures/after-positioning-390.png)     |
| Desktop comparison/gaps | [Viewport](captures/before-benchmarking-1440-viewport.png) · [Full](captures/before-benchmarking-1440.png) | [Viewport](captures/after-benchmarking-1440-viewport.png) · [Full](captures/after-benchmarking-1440.png) |
| Tablet comparison/gaps  | [Viewport](captures/before-benchmarking-768-viewport.png) · [Full](captures/before-benchmarking-768.png)   | [Viewport](captures/after-benchmarking-768-viewport.png) · [Full](captures/after-benchmarking-768.png)   |
| Phone comparison/gaps   | [Viewport](captures/before-benchmarking-390-viewport.png) · [Full](captures/before-benchmarking-390.png)   | [Viewport](captures/after-benchmarking-390-viewport.png) · [Full](captures/after-benchmarking-390.png)   |

## New interactive states

- Selected Shopify identity: [Desktop](captures/after-dna-1440.png), [tablet](captures/after-dna-768.png), [phone](captures/after-dna-390.png).
- Stored Openlane synthetic conflict, filtered to contradictions: [Desktop](captures/after-conflict-1440.png), [tablet](captures/after-conflict-768.png), [phone](captures/after-conflict-390.png).
- Company-specific public-source inspection: [Desktop dock](captures/after-research-source-1440.png), [phone modal](captures/after-research-source-390.png).
- Synthetic source inspection: [Desktop](captures/after-demo-source-1440.png), [phone](captures/after-demo-source-390.png).

## Developer observations

| Dimension              | Observed change                                                                                                                                                | Limit                                                                                                |
| ---------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| Curiosity/exploration  | Previously passive map markers become native selection controls. A named list provides an equivalent entry point.                                              | No target-user discovery test has been conducted.                                                    |
| Strategic identity     | Headline, audience, equal-weight thematic threads, rationale, strengths and watchouts form one coherent selected-company composition.                          | The connected line is a visual organising device, not a learned semantic relationship.               |
| Connected state        | Plot, list and DNA/rationale update together without navigation. Source grouping follows an already-open dock.                                                 | Selection is local to this module and resets at project/module boundaries.                           |
| Evidence               | The company source link sits near the headline; gap records link their own claim evidence. Uncited unknowns stay explicit.                                     | Citation presence does not establish factual verification or sound reasoning.                        |
| Mobile                 | The full list replaces the map, followed by readable linear narrative and a native evidence modal.                                                             | Pages remain long; research caveats are preserved. No phone map or side-by-side DNA comparison.      |
| Tablet                 | Plot and narrative stack instead of compressing both into narrow columns.                                                                                      | More scrolling is intentional; comprehension is unvalidated.                                         |
| Contrast/accessibility | Opaque surfaces, semantic groups, explicit labels and CSS selected indicators remove the old chart’s automated contrast ambiguity in tested states.            | Manual screen-reader, zoom, high-contrast and cross-browser review remains necessary.                |
| Motion/layout          | State feedback uses Fieldnote color/border transitions, with no opacity-gated text or artificial loading. Selection keeps the surrounding page/context intact. | Source docking intentionally reflows the page; dynamic text lengths can change lower section height. |
| Functional fidelity    | Original map coordinates, claims, quotes, methodology, comparison and privacy/export/draft behavior remain.                                                    | Automated coverage and scope checks are bounded evidence.                                            |

## Reproduce

Use the local gzip static server setup in [PERFORMANCE.md](PERFORMANCE.md), with the Phase 6B.1 artifact at port 3006 and the after artifact at 3007. From the repository root:

```sh
REVIEW_LABEL=before REVIEW_URL=http://127.0.0.1:3006/competitive-intelligence-engine/ PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH=/usr/bin/chromium node docs/phase6b2/tools/capture-review.mjs
PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH=/usr/bin/chromium node docs/phase6b2/tools/capture-review.mjs
PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH=/usr/bin/chromium node docs/phase6b2/tools/audit-experience.mjs
```

Omit the Chromium override when using Playwright’s installed browser. The audit expands interpretation/state explanations and opens source inspection at 320/390/768/1440px, with both projects. Raw audit/capture metadata stays in ignored `work/phase6b2`; sanitised results accompany this review. Screenshots are scripted renderings of the production React UI, not standalone HTML prototypes or user-study evidence.
