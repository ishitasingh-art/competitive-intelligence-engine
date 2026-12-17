# Paired performance comparison — Phase 6B.3

## Artifact baseline and cost

Before is the preserved production Pages artifact from approved Phase 6B.2 commit `b9a5cf4`, matching its committed [manifest](../phase6b2/bundle-comparison.json). After is this review branch’s final Pages build, including the narrow-screen pagination correction. Build configuration, dependencies and lockfile are unchanged.

All sizes are bytes; gzip uses Python standard-library level 9 for both versions. Vite’s displayed compression estimates use different settings.

| Artifact             | Before raw | After raw |      Raw change | Before gzip | After gzip |    Gzip change |
| -------------------- | ---------: | --------: | --------------: | ----------: | ---------: | -------------: |
| Entry JavaScript     |    443,428 |   452,940 |          +9,512 |     132,406 |    134,722 |         +2,316 |
| CSS                  |     69,098 |    78,831 |          +9,733 |      13,914 |     15,341 |         +1,427 |
| All six static files |    563,946 |   583,191 | +19,245 (3.41%) |     163,402 |    167,148 | +3,746 (2.29%) |

[Exact filenames and sizes](bundle-comparison.json). Fixture raw sizes are unchanged; generated import references/hash names can change compressed bytes. This is total emitted artifact size, not measured HTTP transfer. The existing application starts asynchronous imports of both curated project chunks; this phase does not change that loading strategy.

The additional entry code covers story selection, local reading state, source-context presentation and native navigation/disclosures. CSS adds scoped narrative/reading/responsive styles. There are no new dependencies, animation/visualization frameworks, font requests or external assets. This is a real, modest size increase; the interface is not assumed faster because fewer full stories are displayed simultaneously.

## Measurement conditions

The helper follows the previous phase’s paired methodology: Chromium, 1440×1000, DPR1, reduced motion, three fresh contexts per version in alternating order; 4× CPU throttle; 150ms latency; 200,000 bytes/s down and 93,750 bytes/s up; HTTP cache disabled. Two identical local Python static servers apply gzip level 9/no-store. No backend or paid provider runs. Heavy acceptance/audit jobs finish before timing.

Profiles cover default synthetic **overview**, **opportunities** and **recommendations**. The overview provides a shared-entry comparison; the two redesigned routes have different content/layout and therefore potentially different LCP candidates. These are fresh paired measurements against the approved artifact, rather than assuming earlier host timings are stable guarantees.

Startup observers collect FCP, LCP, CLS and long-task durations before interaction. Source opening measures click-to-two-animation-frames with the dialog open. After-only story selection and reading entry/exit use the same two-frame observation, with story geometry/overflow recorded. The old UI has no equivalent selection or reading interaction, so these have no invented baseline values. They are paint proxies, **not INP**, and long-task totals are not Lighthouse TBT.

Three virtualized-host runs per version cannot establish statistical significance, field p75 quality, performance equivalence or user-perceived improvement. Reading mode and source docking intentionally change layout. Story text lengths and disclosure choices may change the lower content height without moving the story’s column origin.

## Paired observations

Chromium 156.0.8078.79, Node 24.22.3. All acceptance/audit jobs had finished before timing. [Overview raw runs](performance-overview.json), [opportunity raw runs](performance-opportunities.json), [GTM raw runs](performance-recommendations.json).

| Metric                             | Phase 6B.2 median (range) | Phase 6B.3 median (range) |
| ---------------------------------- | ------------------------: | ------------------------: |
| Overview FCP                       |     1,732ms (1,624–1,928) |     1,672ms (1,660–1,676) |
| Overview LCP                       |     2,372ms (2,268–2,448) |     2,240ms (2,212–2,324) |
| Overview CLS                       |                     0.050 |                     0.050 |
| Overview source-opening proxy      |      108.2ms (90.3–123.4) |     134.5ms (125.0–139.8) |
| Opportunities FCP                  |     1,624ms (1,612–1,768) |     1,660ms (1,616–1,672) |
| Opportunities LCP                  |     2,112ms (2,084–2,340) |     2,204ms (2,168–2,220) |
| Opportunities CLS                  |                     0.046 |                     0.052 |
| Opportunities source-opening proxy |     135.4ms (112.7–182.6) |      128.4ms (71.9–133.1) |
| GTM FCP                            |     1,716ms (1,648–1,736) |     1,660ms (1,640–1,776) |
| GTM LCP                            |     2,232ms (2,180–2,280) |     2,252ms (2,228–2,500) |
| GTM CLS                            |                     0.030 |                     0.052 |
| GTM source-opening proxy           |     122.8ms (117.6–168.0) |     163.4ms (137.5–214.3) |

New interaction observations (no equivalent baseline interaction existed):

| Paint proxy       | Opportunities median (range) | GTM median (range) |
| ----------------- | ---------------------------: | -----------------: |
| Select next story |           41.5ms (41.3–43.9) | 48.6ms (30.9–55.5) |
| Enter reading     |           26.4ms (25.3–30.7) | 33.6ms (23.6–43.0) |
| Exit reading      |           35.1ms (32.9–37.9) | 34.1ms (30.8–47.1) |

In the measured first→second synthetic story transitions, story x/y/width/height stayed unchanged and document overflow stayed zero in all six observations. Other copy lengths or disclosure states may change lower content height. Reading mode and source docking deliberately change the available width.

## Regression investigation

The initial source-opening medians were higher on overview (+26.3ms) and GTM (+40.6ms). A separate cold paired follow-up was run under the same profile, three contexts per version, adding CDP layout/style/script counters and startup layout-shift attribution. [All follow-up samples](source-opening-profile.json) remain alongside the initial results; they do not replace them.

| Follow-up source proxy | Before median (range) |  After median (range) |
| ---------------------- | --------------------: | --------------------: |
| Overview               |  152.1ms (93.9–188.2) | 150.6ms (135.4–169.1) |
| GTM                    | 155.4ms (149.7–195.5) | 148.9ms (122.9–181.1) |

The larger initial median slowdown did not persist in this follow-up. CDP reported one layout and two style recalculations per source opening in both versions. Median overview layout/style/script durations changed from 29.5/19.5/63.7ms to 34.1/20.8/69.1ms; GTM changed from 50.6/17.8/53.7ms to 34.6/21.1/60.4ms. Some script/style work increases while layout work varies; these counters do not isolate a specific CSS rule or establish performance equivalence. Task-duration medians were similar. No speed improvement is claimed from either small sample.

The GTM startup CLS increase is reproducible: roughly 0.030→0.052, an absolute increase of 0.021. The only recorded unstable element in the follow-up startup entries was the existing footer moving out of the initial viewport when loaded fixture content replaced the loading UI. Both versions have this loading transition; the new composition changes its shift impact. No observer entry was suppressed or relabelled. The higher CLS remains a disclosed cost, with loading-shell footprint/reservation a potential future improvement. This lab result does not certify a field threshold.

The deterministic additional cost remains 3,746 compressed bytes. Most paint medians are near the baseline, but the opportunity LCP sample is 92ms higher, GTM CLS is higher, and source-opening ranges show variability. These are review trade-offs, not a general claim of faster reading or runtime. No heavy library or speculative caching/architecture rewrite was introduced to chase a tiny sample.

Reproduce the follow-up after the main measurements with `node docs/phase6b3/tools/profile-source-opening.mjs` (the same optional Chromium environment override applies). It uses the two local servers below and writes ignored `work/phase6b3/source-opening-profile.json`. CDP duration counters are reported in seconds in the JSON; tables here convert them to milliseconds.

## Reproduce

Keep the baseline checkout separate:

```sh
git worktree add --detach work/phase6b3/baseline-source b9a5cf4
cd work/phase6b3/baseline-source
npm ci
npm run build:pages
```

Back at this branch’s repository root:

```sh
npm run build:pages
mkdir -p work/phase6b3/before-site work/phase6b3/after-site
ln -s "$PWD/work/phase6b3/baseline-source/dist" work/phase6b3/before-site/competitive-intelligence-engine
ln -s "$PWD/dist" work/phase6b3/after-site/competitive-intelligence-engine
```

Reuse existing symlinks if present. Start one server per terminal:

```sh
python3 docs/phase6b1/tools/serve-perf.py work/phase6b3/before-site 3008
```

```sh
python3 docs/phase6b1/tools/serve-perf.py work/phase6b3/after-site 3009
```

After all other heavy browser jobs finish, measure sequentially:

```sh
PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH=/usr/bin/chromium node docs/phase6b3/tools/measure-performance.mjs
REVIEW_ROUTE=opportunities PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH=/usr/bin/chromium node docs/phase6b3/tools/measure-performance.mjs
REVIEW_ROUTE=recommendations PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH=/usr/bin/chromium node docs/phase6b3/tools/measure-performance.mjs
```

Omit the executable override with Playwright’s installed browser. `BASELINE_URL`/`AFTER_URL` can override local prefixed addresses. Raw runs go to ignored `work/phase6b3/performance-*.json`; sanitised review copies accompany this report. Stop review servers when finished. These are loopback static-file servers, not public application APIs or a deployment.
