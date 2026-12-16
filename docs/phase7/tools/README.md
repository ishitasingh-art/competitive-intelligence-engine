# Reproducing the readiness evidence

Use Node 24.12+, `npm ci` and the committed dependencies. No new application package is required. Test browsers are tooling downloads, not product dependencies. Never enable the provider for these checks.

## Builds and static servers

Build accepted `0f3e7a8` in a separate checkout and preserve its Pages `dist` before building this branch. This review uses ignored `work/phase7/baseline-dist` and the final candidate `dist`, linked as `competitive-intelligence-engine` inside `work/phase7/before-site` and `after-site`. Serve both with the same [gzip-9 local server](../../phase6b1/tools/serve-perf.py), ports 3014/3016. These are loopback-only test artifacts, not deployments or public previews.

```sh
python docs/phase6b1/tools/serve-perf.py work/phase7/before-site 3014
python docs/phase6b1/tools/serve-perf.py work/phase7/after-site 3016
```

Run final checks described in [VERIFICATION.md](../VERIFICATION.md). `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH=/usr/bin/chromium` selects this host's installed browser; omit it when using Playwright's installed Chromium.

## Browser coverage

On a supported host install the official matching browsers and system dependencies using Playwright's documented `npx playwright install --with-deps chromium firefox webkit`. This environment used a workspace browser cache (`PLAYWRIGHT_BROWSERS_PATH=/workspace/marketlens-ai/work/phase7/browsers`), official Firefox/WebKit downloads and system Chromium. Firefox needs a writable supported browser profile; the available execution environment permitted it outside the filesystem sandbox. No Firefox sandbox disabling flags were used. WebKit remains blocked by missing libraries; user-local package downloads were unsuccessful and no system/package protection was bypassed.

```sh
npx playwright test --config=playwright.release.config.ts --project=chromium-wide --project=chromium-compact --project=firefox-wide --project=firefox-compact --workers=2
# Future supported host only; NOT run successfully here:
npx playwright test --config=playwright.release.config.ts --project=webkit-wide --project=webkit-compact --workers=2
```

The release config serves the Pages build on loopback port 3015, under the project subdirectory, without a backend. Its JSON report is written to ignored `work/phase7/compatibility-results.json`; the retained summary removes local trace paths. Full traces remain ignored. The retained sequential result has 30 passes and two Firefox scan crashes; it is not an all-green compatibility claim. `probe-firefox-axe.mjs` independently reproduces the AI Workspace scan crash on both static builds.

The same eight scenarios also run in the complete existing development suite.

## Visual, accessibility and zoom observations

```sh
PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH=/usr/bin/chromium node docs/phase7/tools/capture-review.mjs
PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH=/usr/bin/chromium node docs/phase7/tools/zoom-workspace.mjs
PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH=/usr/bin/chromium node docs/phase7/tools/zoom-presentation.mjs
python docs/phase7/tools/check-integrity.py
```

Captures are real React production artifacts, before/after at 1440/768/390 CSS pixels. Zoom helpers use a new isolated Chromium profile and native `chrome.settingsPrivate` zoom at 200%/400%; they do not alter the shared browser or substitute CSS zoom/device scale. Screen-reader/device testing requires separate people/tools and is not inferred from axe.

## Paired performance

Stop other builds and automated browser suites first. Keep both static artifacts fixed. Run sequentially; do not parallelize these profiles:

```sh
REVIEW_ROUTE=overview PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH=/usr/bin/chromium node docs/phase7/tools/measure-performance.mjs
REVIEW_ROUTE=positioning PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH=/usr/bin/chromium node docs/phase7/tools/measure-performance.mjs
REVIEW_ROUTE=recommendations PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH=/usr/bin/chromium node docs/phase7/tools/measure-performance.mjs
REVIEW_ROUTE=ai-workspace PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH=/usr/bin/chromium node docs/phase7/tools/measure-performance.mjs
REVIEW_ROUTE=recommendations MEASURE_WIDTH=390 PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH=/usr/bin/chromium node docs/phase7/tools/measure-performance.mjs
```

Also run `REVIEW_ROUTE=overview MEASURE_WIDTH=390` for cold mobile presentation entry. Preserve the initial Positioning JSON before repeating that profile; this review retains the follow-up separately as `performance-positioning-followup-1440.json`. Use `python docs/phase7/tools/summarize-performance.py` after copying the raw JSON to `results/`. Seven paired runs (six distinct profiles plus the Positioning follow-up) are retained, with 42 navigations in total.

Each profile alternates three runs per variant, fresh contexts, cache disabled, reduced motion, 4× CPU, 150ms latency, 200,000B/s down and 93,750B/s up. The synthetic default curated project is consistent across both builds; these are controlled laboratory observations, not field Core Web Vitals or physical-device results. First presentation entry is measured in both builds, with optional chunks cold. Evidence and committed selections use two animation frames, not Playwright click auto-wait as a performance proxy. Route transition includes actual React commitment. Raw performance JSON goes to ignored `work/phase7/`; copy reviewed results into `results/`.

A failed exploratory helper/run is not counted as successful final evidence. Keep actual errors and final pass/fail scope explicit in the report. No claim of statistical significance is supported by three samples.
