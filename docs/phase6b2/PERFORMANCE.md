# Performance comparison with Phase 6B.1

## Baseline and artifact cost

The baseline is the approved **Phase 6B.1 artifact at `7b0a2d8`**, matching the exact filenames/sizes in its [bundle report](../phase6b1/bundle-comparison.json). It was preserved before this phase’s first build. The after artifact is the production Pages build for this review branch. Dependencies, lockfile, base-path settings and build configuration are unchanged.

Bytes below use the same Python standard-library gzip level 9 calculation for both artifacts; do not mix these with Vite’s differently configured gzip estimates.

| Artifact             | Before raw | After raw |      Raw change | Before gzip | After gzip |    Gzip change |
| -------------------- | ---------: | --------: | --------------: | ----------: | ---------: | -------------: |
| Entry JavaScript     |    432,277 |   443,428 |         +11,151 |     129,994 |    132,406 |         +2,412 |
| CSS                  |     58,923 |    69,098 |         +10,175 |      12,188 |     13,914 |         +1,726 |
| All six static files |    542,620 |   563,946 | +21,326 (3.93%) |     159,264 |    163,402 | +4,138 (2.60%) |

[Exact artifact manifest](bundle-comparison.json). This sums emitted files, not first-navigation network transfer; fixture chunks remain lazy-loaded. Their raw sizes are unchanged, while generated filenames/import references can change. The entry bundle includes the new components on all routes, following the existing eager module architecture. No heavy visualization/animation library, dependency, font request, tracker or external service is added.

The implementation retains the existing stylesheet rather than performing an unrelated consolidation. The extra CSS and component/selection/filter code have a real, disclosed cost. A richer interface is not automatically a faster one.

## Consistent local methodology

The measurement helper builds on the Phase 6B.1 script and uses its same conditions: Chromium, 1440×1000, DPR1, reduced motion, three cold contexts per version, alternating order, 4× CPU throttle, 150ms latency, 200,000 bytes/s down, 93,750 bytes/s up, HTTP cache disabled. Identical local Python servers apply gzip level 9 and no-store; no backend runs. The tests and accessibility jobs finish before timing begins.

Two paired profiles are measured: default synthetic **overview**, comparable with the Phase 6B.1 report, and default synthetic **positioning**, the changed route. This is a fresh same-session comparison against the preserved baseline, rather than treating earlier host timings as immutable performance guarantees. The [original Phase 6B.1 recorded sample](../phase6b1/performance-runs.json) remains available for context.

Browser observers collect FCP, LCP, startup CLS and long-task durations before source interaction. Source opening measures a click followed by two animation frames with the dialog open. The positioning profile additionally measures the new company selection and records Messaging DNA geometry before/after. This is a **paint proxy, not INP**; long-task totals are not Lighthouse TBT. The old UI has no equivalent company-selection interaction, so no invented baseline selection time is supplied.

Only three runs per version are used. Virtualized-host noise, changed content/LCP candidates and different DOM structure limit inference. These are not field p75 metrics, proof of Core Web Vitals compliance, statistically significant improvements or a usability study. Source docking intentionally changes layout. Different company copy can change the lower content height; that is distinct from preserving the selected panel’s placement and width.

## Observed paired measurements

Chromium 156.0.8078.79, Node 24.22.3. All heavy browser checks had completed before these runs. The raw [overview profile](performance-overview.json) and [positioning profile](performance-positioning.json) contain all twelve runs, settings and observed panel geometry.

| Route / metric                   | Phase 6B.1 median (range) | Phase 6B.2 median (range) |
| -------------------------------- | ------------------------: | ------------------------: |
| Overview FCP                     |     1,720ms (1,684–1,824) |     1,808ms (1,568–1,900) |
| Overview LCP                     |     2,364ms (2,312–2,552) |     2,404ms (2,188–2,524) |
| Overview CLS                     |                     0.050 |                     0.050 |
| Overview source-opening proxy    |     145.8ms (143.0–172.8) |     148.3ms (137.0–197.3) |
| Positioning FCP                  |     1,664ms (1,632–1,880) |     1,644ms (1,604–1,796) |
| Positioning LCP                  |     2,276ms (2,220–2,436) |     2,216ms (2,164–2,520) |
| Positioning CLS                  |                     0.038 |                     0.043 |
| Positioning source-opening proxy |     137.1ms (134.2–138.7) |     139.3ms (123.9–193.2) |

On the new positioning view, company-selection-to-two-frames measured **32.6ms median (30.6–38.4)** under the same throttle. The old static map had no selection interaction. In these three Northstar→Cartwise observations, Messaging DNA retained the exact same x/y position, width and height, and document overflow stayed zero. This is one measured company transition; other stored copy lengths may change lower section heights. The interaction tests separately exercise every researched company and touch/keyboard behavior.

## Regression investigation and interpretation

The overview median FCP is 88ms slower (5.1%); median LCP is 40ms slower (1.7%). Their run ranges overlap. The unchanged overview layout has unchanged startup CLS. The new entry code/styles add a deterministic 4,138 compressed bytes; there are no new network assets or dependencies to explain a larger transfer expansion.

The changed positioning view has slightly lower FCP/LCP medians in this sample, while its startup CLS rises by about 0.005 and source-opening median by 2.2ms. The new single-company composition, plot controls and different LCP content make this a different rendering task. No speed improvement is claimed. Source-opening ranges widen, including a 193.2ms positioning observation, despite similar medians; real-device and longer-session responsiveness remain to validate.

Reviewing paired runs, artifact contents, the expanded-state layout audit and recorded panel geometry found no sustained large timing regression requiring an architectural change in this slice. This small sample does not prove performance equivalence. The costs and isolated slower observations remain disclosed; code splitting or stylesheet consolidation should follow further profiling rather than being added speculatively. No timing failures were hidden or thresholds relaxed.

The earlier Phase 6B.1 report recorded overview FCP/LCP medians of 1,868/2,528ms on the same profile, versus 1,720/2,364ms for the preserved baseline in this paired rerun. That variation is another reason to use the fresh paired comparison and avoid claiming an improvement from historical timings alone.

## Reproduce

Create an isolated baseline checkout so the review branch’s files remain untouched:

```sh
git worktree add --detach work/phase6b2/baseline-source 7b0a2d8
cd work/phase6b2/baseline-source
npm ci
npm run build:pages
```

Back at the review branch’s repository root:

```sh
npm run build:pages
mkdir -p work/phase6b2/before-site work/phase6b2/after-site
ln -s "$PWD/work/phase6b2/baseline-source/dist" work/phase6b2/before-site/competitive-intelligence-engine
ln -s "$PWD/dist" work/phase6b2/after-site/competitive-intelligence-engine
```

Reuse existing symlinks if already present. Start the identical static-only servers, one per terminal:

```sh
python3 docs/phase6b1/tools/serve-perf.py work/phase6b2/before-site 3006
```

```sh
python3 docs/phase6b1/tools/serve-perf.py work/phase6b2/after-site 3007
```

Then measure, sequentially, after all other heavy browser jobs finish:

```sh
PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH=/usr/bin/chromium node docs/phase6b2/tools/measure-performance.mjs
REVIEW_ROUTE=positioning PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH=/usr/bin/chromium node docs/phase6b2/tools/measure-performance.mjs
```

Omit the executable override when using Playwright’s installed browser. `BASELINE_URL` and `AFTER_URL` can override the prefixed local addresses. Raw runs go to ignored `work/phase6b2/performance-overview.json` and `performance-positioning.json`. Stop review servers when finished. Neither is a public API or a deployment.
