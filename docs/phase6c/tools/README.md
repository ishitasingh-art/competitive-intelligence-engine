# Reproducing the Phase 6C review

Use the existing locked dependencies and Node 24. The helpers use the project’s Playwright/axe packages, Chromium and local static files. They do not call a provider, collect live research or change application/deployment configuration.

Build the accepted `0ae761d` baseline in a separate checkout, preserve its Pages `dist`, then build this branch with `npm run build:pages`. Serve the baseline and refined artifacts under `/competitive-intelligence-engine/` on loopback ports 3012 and 3013 using the same [gzip review server](../../phase6b1/tools/serve-perf.py). The review used ignored `work/phase6c/before-site/competitive-intelligence-engine` and `work/phase6c/after-site/competitive-intelligence-engine` symlinks to frozen builds.

```sh
REVIEW_LABEL=before REVIEW_URL=http://127.0.0.1:3012/competitive-intelligence-engine/ PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH=/usr/bin/chromium node docs/phase6c/tools/capture-experience.mjs
REVIEW_AUDIT=1 PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH=/usr/bin/chromium node docs/phase6c/tools/capture-experience.mjs
PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH=/usr/bin/chromium node docs/phase6c/tools/review-zoom.mjs
REVIEW_ROUTE=overview PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH=/usr/bin/chromium node docs/phase6c/tools/measure-performance.mjs
```

Captures cover the six corresponding workspace subjects before the feature and six presentation chapters afterwards. Additional synthetic boundaries/conflict captures use the original fictional project; set `REVIEW_SYNTHETIC_ONLY=1` to repeat only those four checks without overwriting the main audit. The baseline did not have Presentation Mode. Set `REVIEW_AUDIT=1` for chapter and source-inspector axe scans; omit it for pictures only. Helpers overwrite corresponding review captures and write transient JSON to ignored `work/phase6c`.

Zoom uses a fresh isolated Chromium profile and native settings zoom, then captures the compositor. It checks focus, reflow, evidence dismissal and exit. No shared browser profile settings are changed.

Performance alternates three cold runs per build, with identical gzip/network/CPU/cache settings. Repeat with `REVIEW_ROUTE=recommendations`, `ai-workspace`, or `MEASURE_WIDTH=390 REVIEW_ROUTE=recommendations`. Stop other browser suites and heavy verification before profiling. The new mode’s entry/chapter/exit measurements exist only on the refined artifact; no nonexistent baseline mode timing is invented.

Copy only reviewed, non-sensitive observations into `../results/`. Keep logs, browser profiles, builds and test traces out of Git. Read the reports for limitations; these scripts do not certify accessibility, strategic correctness or real-world performance.
