# Bundle and local performance comparison

## Artifact cost

Baseline: the v1.0.0 frontend used in Phase 6A (`9b3faa0`, unchanged by the Phase 6A documentation commit). After: Phase 6B.1 production Pages build, not the development server or ordinary local-provider build. Both use the same dependency lockfile and build configuration.

All numbers below are **bytes**, with gzip level 9 calculated consistently using Python’s standard library. Vite’s displayed gzip estimates use a different compression configuration and should not be mixed with this table.

| Artifact           | Before raw | After raw |      Raw change | Before gzip | After gzip |    Gzip change |
| ------------------ | ---------: | --------: | --------------: | ----------: | ---------: | -------------: |
| Entry JavaScript   |    426,821 |   432,277 |          +5,456 |     128,393 |    129,994 |         +1,601 |
| CSS                |     42,941 |    58,923 |         +15,982 |       9,369 |     12,188 |         +2,819 |
| All 6 static files |    521,182 |   542,620 | +21,438 (4.11%) |     154,844 |    159,264 | +4,420 (2.85%) |

[Exact filenames and sizes](bundle-comparison.json). This is the total emitted artifact, not a claim that every lazy data chunk is downloaded on first navigation. The two fixture chunks retain their raw sizes; generated import references/hash filenames can change. Research data itself is unchanged.

No packages, runtime font requests, trackers or third-party UI assets are added. The CSS delta reflects an additive shared foundation plus responsive briefing/dock styles. JavaScript adds component state/lifecycle and the read-only citation index. This is a modest but real size increase, not a performance reduction claim.

## Local timing methodology

`tools/measure-performance.mjs` uses existing Playwright with Chromium. Identical loopback Python static servers serve baseline and after artifacts with gzip level 9 and no-store. The script runs three cold contexts per version in alternating order, 1440×1000, DPR 1, reduced motion, 4× CPU throttling, 150ms network latency, 200,000 bytes/second download and 93,750 bytes/second upload. HTTP cache is disabled. No backend or third-party service runs.

The measured startup is the default synthetic project, not the researched project selected for screenshots. The default route’s loading, text and LCP element change with the redesign. The script records FCP, LCP, CLS and long tasks through browser observers, then clicks Evidence library and measures elapsed time to two animation frames with the source dialog open. This last value is a **click-to-two-frame proxy, not INP**. Long-task observations are not Lighthouse TBT.

These are small-sample measurements from a virtualised lab, without field traffic. Three runs do not establish statistical significance, a p75, a Core Web Vitals pass or a user-perceived speed gain. The runtime comparison must be considered alongside the deterministic bundle increase and functional behavior.

## Observed timings

Measured after the acceptance suites finished, with Chromium 156.0.8078.79 and Node 24.22.3. [All six raw runs and profile](performance-runs.json).

| Metric                            | Before median (range) |  After median (range) |
| --------------------------------- | --------------------: | --------------------: |
| FCP                               | 1,720ms (1,668–1,844) | 1,868ms (1,548–1,932) |
| LCP                               | 2,380ms (2,272–2,568) | 2,528ms (2,092–2,608) |
| CLS                               |                 0.031 |                 0.050 |
| Source click-to-two-frame proxy   | 144.7ms (112.8–176.9) | 167.9ms (138.4–204.2) |
| Total observed long-task duration |       579ms (560–741) |       638ms (457–713) |

The medians are slower in this sample: FCP and LCP each by 148ms, and the source proxy by 23.2ms. Ranges overlap substantially. The redesign also has a larger initial text block and a different responsive layout/LCP candidate. These results do not demonstrate a speed improvement, nor isolate the cause of the change. CLS increases by about 0.020 in this cold-start sample; no field quality threshold is claimed.

The deterministic finding is the additional 4.4KB compressed artifact. There is no dependency/font/network expansion. Further stylesheet consolidation or loading-layout work should follow profiling and product review, rather than an unrequested architectural rewrite. These figures are disclosed as a performance trade-off of this slice.

## Reproduction

Run from the repository root. Keep the baseline source separate, and finish all builds before measuring. Do not run acceptance suites or other heavy browser jobs concurrently with the timing script.

```sh
git worktree add --detach work/phase6b1/baseline-source 9b3faa0
cd work/phase6b1/baseline-source
npm ci
npm run build:pages
```

Back at this branch’s repository root:

```sh
npm run build:pages
mkdir -p work/phase6b1/before-site work/phase6b1/after-site
ln -s "$PWD/work/phase6b1/baseline-source/dist" work/phase6b1/before-site/competitive-intelligence-engine
ln -s "$PWD/dist" work/phase6b1/after-site/competitive-intelligence-engine
```

Start one server per terminal (reuse existing symlinks if already present):

```sh
python3 docs/phase6b1/tools/serve-perf.py work/phase6b1/before-site 3004
```

```sh
python3 docs/phase6b1/tools/serve-perf.py work/phase6b1/after-site 3005
```

Then in another terminal:

```sh
PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH=/usr/bin/chromium node docs/phase6b1/tools/measure-performance.mjs
```

Omit the environment variable for Playwright’s installed browser. The script defaults to the prefixed paths on these two ports; `BASELINE_URL`/`AFTER_URL` can override them. Raw runs go to ignored `work/phase6b1/performance-runs.json`. Stop the local servers when review is finished. These are local static-file review servers, not exposed application APIs.
