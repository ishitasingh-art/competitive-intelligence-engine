# Before-and-after review

The reference is the released v1.0.0 frontend (`9b3faa0`), unchanged during Phase 6A. [Original Phase 6A desktop](../phase6a/baseline/overview-desktop.png), [phone](../phase6a/baseline/overview-mobile.png) and [QA record](../phase6a/qa-results.json) remain untouched. Fresh viewport captures of that same baseline sit beside the new locally built Pages application in the [comparison gallery](comparison.html).

Both sets use the stored Salesforce Commerce Cloud case study, Chromium, reduced motion, desktop 1440×1000 and phone 390×844. Evidence captures select Salesforce source **SF-01**: the baseline enters through the complete library, while the new UI enters through the lead finding’s citation group. Group counts therefore differ; the excerpt is the same. Full-page images of the new fixed dock show its viewport-bound height, not a missing continuation below it.

## Screenshots

| State            | Before                                                 | After                                                                                     |
| ---------------- | ------------------------------------------------------ | ----------------------------------------------------------------------------------------- |
| Desktop briefing | [Viewport](captures/before-briefing-viewport-1440.png) | [Viewport](captures/briefing-viewport-1440.png) · [Full page](captures/briefing-1440.png) |
| Phone briefing   | [Viewport](captures/before-briefing-viewport-390.png)  | [Viewport](captures/briefing-viewport-390.png) · [Full page](captures/briefing-390.png)   |
| Desktop evidence | [Viewport](captures/before-evidence-viewport-1440.png) | [Viewport](captures/evidence-viewport-1440.png) · [Full page](captures/evidence-1440.png) |
| Phone evidence   | [Viewport](captures/before-evidence-viewport-390.png)  | [Viewport](captures/evidence-viewport-390.png) · [Full page](captures/evidence-390.png)   |

## Observations, rather than user-study scores

| Criterion               | Change and review assessment                                                                                                                                                                           | Practical limit                                                                                                                                      |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| Visual sophistication   | Warm paper, ink and restrained rust accent replace the generic purple/white treatment. Georgia headlines, an asymmetric story/selection rail and a ruled fact strip establish a distinctive hierarchy. | Aesthetic approval belongs to the product owner; no preference study was run.                                                                        |
| Insight discoverability | The first existing interpretation leads. At 1440px its headline starts at y=417 versus about y=1340 in the baseline; at 390px it starts at y=553 versus about y=2764.                                  | Position is a rendering measurement, not evidence of better comprehension or strategic importance.                                                   |
| Reading experience      | Larger body/excerpt text and clearer story, source and limitation order. Original full context remains expandable.                                                                                     | The complete phone page is still long. No reading-time claim is made.                                                                                |
| Interaction quality     | Native finding buttons expose selection; disclosures expand context; short source-panel translations respect reduced motion.                                                                           | Touch satisfaction and announcement quality need human validation.                                                                                   |
| Evidence accessibility  | Wide-screen dock leaves the finding usable, with the exact excerpt and limitation before URL/date details. Explicit citation index extends across existing records.                                    | Citations alone never establish reasoning quality. Source dates remain historical.                                                                   |
| Mobile usability        | A full-width native modal, large Close control, preserved context and search, readable excerpt and safe focus return.                                                                                  | Source list and source detail can scroll; cross-browser/touch tasks remain outstanding.                                                              |
| Accessibility           | Visible focus, keyboard controls, semantic group labels and no animation dependency. All eight briefing/source viewport scans pass configured axe rules without violations or incomplete checks.       | Other module positioning-map contrast remains an incomplete automated check requiring manual inspection. This is not an accessibility certification. |
| Performance             | No added packages, runtime fonts or third-party calls. [Measured artifact and lab comparison](PERFORMANCE.md).                                                                                         | CSS grows because this slice layers onto the existing styles. Lab timings are not field metrics.                                                     |
| Functional preservation | Original data, routes, calculations, exports, local drafts and disabled live integration are retained and covered by regression tests.                                                                 | Scope review and tests reduce risk; they are not proof of every possible state.                                                                      |

The first headline also fits the initial viewport at 320px (y=626 to736) and 768px (y=523 to607). There is no horizontal document overflow or page error in those captures, open or closed. See [machine-readable viewport checks](viewport-checks.json).

## Reproduce the captures

Use the production Pages build; `capture-review.mjs` defaults to the local gzip static review server on port 3005. No backend is started.

```sh
npm run build:pages
mkdir -p work/phase6b1/after-site
ln -s "$PWD/dist" work/phase6b1/after-site/competitive-intelligence-engine
python3 docs/phase6b1/tools/serve-perf.py work/phase6b1/after-site 3005
```

In a second terminal:

```sh
PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH=/usr/bin/chromium node docs/phase6b1/tools/capture-review.mjs
```

Omit the environment variable when using Playwright’s installed browser. The script writes review images and ignored `work/phase6b1/inspection.json`. It checks 320/390/768/1440 widths with axe before and after opening evidence. Baseline viewport capture uses `capture-before.mjs`, expecting the matching baseline artifact at port 3004; see the [performance reproduction setup](PERFORMANCE.md). Existing destinations should be reused rather than creating a second symlink inside them.
