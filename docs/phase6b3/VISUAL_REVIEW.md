# Before-and-after review

Baseline: approved Phase 6B.2 commit `b9a5cf4`, using its preserved production Pages artifact. After: this Phase 6B.3 review branch, also built in Pages mode and served locally. Both use the unchanged commerce fixture, system fonts and reduced motion in Chromium.

Captures use desktop **1440×1000**, tablet **768×1000** and phone **390×1000**. Touch tests additionally use 390×844, and the layout/accessibility audit covers 320px. These are scripted renderings of production React components, not prototypes or a human usability study.

## Matching entry states

| View                  | Before                                                                                                           | After                                                                                                          |
| --------------------- | ---------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| Desktop opportunities | [Viewport](captures/before-opportunities-1440-viewport.png) · [Full](captures/before-opportunities-1440.png)     | [Viewport](captures/after-opportunities-1440-viewport.png) · [Full](captures/after-opportunities-1440.png)     |
| Tablet opportunities  | [Viewport](captures/before-opportunities-768-viewport.png) · [Full](captures/before-opportunities-768.png)       | [Viewport](captures/after-opportunities-768-viewport.png) · [Full](captures/after-opportunities-768.png)       |
| Phone opportunities   | [Viewport](captures/before-opportunities-390-viewport.png) · [Full](captures/before-opportunities-390.png)       | [Viewport](captures/after-opportunities-390-viewport.png) · [Full](captures/after-opportunities-390.png)       |
| Desktop GTM           | [Viewport](captures/before-recommendations-1440-viewport.png) · [Full](captures/before-recommendations-1440.png) | [Viewport](captures/after-recommendations-1440-viewport.png) · [Full](captures/after-recommendations-1440.png) |
| Tablet GTM            | [Viewport](captures/before-recommendations-768-viewport.png) · [Full](captures/before-recommendations-768.png)   | [Viewport](captures/after-recommendations-768-viewport.png) · [Full](captures/after-recommendations-768.png)   |
| Phone GTM             | [Viewport](captures/before-recommendations-390-viewport.png) · [Full](captures/before-recommendations-390.png)   | [Viewport](captures/after-recommendations-390-viewport.png) · [Full](captures/after-recommendations-390.png)   |

Before shows all original cards. After selects the first original record and offers the rest through its equivalent story controls. This is a deliberate interaction change, not a claim that fewer research records exist.

## Reading and evidence states

The reading captures select the second original record; its source IDs and narrative text remain unchanged.

- Opportunity reading: [desktop](captures/reading-opportunities-1440.png), [tablet](captures/reading-opportunities-768.png), [phone](captures/reading-opportunities-390.png).
- GTM reading: [desktop](captures/reading-recommendations-1440.png), [tablet](captures/reading-recommendations-768.png), [phone](captures/reading-recommendations-390.png).
- Source inspection while reading opportunities: [desktop dock](captures/source-opportunities-1440.png), [phone modal](captures/source-opportunities-390.png).
- Source inspection while reading GTM: [desktop](captures/source-recommendations-1440.png), [phone](captures/source-recommendations-390.png).

[Local comparison gallery](comparison.html). GitHub displays its HTML source; the PNG links above work directly.

## Developer observations and limits

| Dimension           | Observed design change                                                                                                                                      | Validation limit                                                                                                    |
| ------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| Strategic hierarchy | Selected titles receive large serif treatment; source context, interpretation, uncertainty and validation have distinct ruled sections.                     | Visual sophistication is a review judgment, not a user rating.                                                      |
| Decision flow       | Opportunity assumptions start open. GTM experiments/metrics sit behind a clear disclosure; proposed action remains visible.                                 | No study proves that users understand or act on these distinctions.                                                 |
| Evidence            | Direct group/single-source entry, visible IDs, ownership/date/limitation detail, and the existing dock/modal.                                               | Citation integrity does not validate strategic reasoning or causality.                                              |
| Selection           | A desktop rail, compact native picker on smaller screens/reading mode, category/confidence filters and Previous/Next controls replace repeated full panels. | One story is visible at a time; cross-story comparison still requires switching. Complete exports remain available. |
| Reading             | Sidebar distraction is removed; widths/type increase while project, source/export controls, dates, confidence and limitations remain accessible.            | This is not presentation mode or a persistent preference. Modern-browser/assistive-technology review remains.       |
| Mobile              | Duplicate decorative headings are removed; native selection and focus-aware Previous/Next support movement between stories.                                 | Trust context and complete caveats still require scrolling. No reading-time improvement is claimed.                 |
| Motion              | Color/border feedback follows Fieldnote; no autoplay or opacity-gated narrative. Reduced motion remains functional.                                         | Automated emulation is not a physical-device motion-preference study.                                               |
| Preservation        | Original records, confidence, priority, source text and complete exports remain.                                                                            | Tests and source-scope checks are bounded evidence, not proof of every possible state.                              |

## Reproduce

Start the two identical static review servers from the [performance setup](PERFORMANCE.md), with Phase 6B.2 at 3008 and the after build at 3009. From repository root:

```sh
REVIEW_LABEL=before REVIEW_URL=http://127.0.0.1:3008/competitive-intelligence-engine/ PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH=/usr/bin/chromium node docs/phase6b3/tools/capture-review.mjs
PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH=/usr/bin/chromium node docs/phase6b3/tools/capture-review.mjs
PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH=/usr/bin/chromium node docs/phase6b3/tools/audit-experience.mjs
```

Omit the executable override with Playwright’s installed browser. Captures use only existing public/labelled synthetic content. The audit expands source metadata, research limitations and GTM experiment details in normal/reading modes and inspects reading-mode source dialogs at four widths, in both projects. It does not fetch the cited vendor pages.
