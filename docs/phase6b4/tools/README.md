# Local review tools

Run from the repository root with the existing locked dependencies. No helper starts a provider or calls a paid API. Use two local production artifacts, with the accepted `4808fe8` baseline on loopback port 3010 and the refinement on 3011. Both must expose `/competitive-intelligence-engine/`. See [performance reproduction](../PERFORMANCE.md#reproduction) for serving them identically.

```sh
PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH=/usr/bin/chromium node docs/phase6b4/tools/capture-routes.mjs
PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH=/usr/bin/chromium node docs/phase6b4/tools/audit-strategies.mjs
PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH=/usr/bin/chromium node docs/phase6b4/tools/zoom-review.mjs
PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH=/usr/bin/chromium node docs/phase6b4/tools/review-interactions.mjs
```

For baseline captures/audits/zoom, set `REVIEW_LABEL=before REVIEW_URL=http://127.0.0.1:3010/competitive-intelligence-engine/`. For pictures without redoing axe checks, set `REVIEW_AUDIT=0`; previous audit JSON remains intact. Screenshots overwrite the corresponding review images. AI captures always use labelled synthetic input and free simulation.

`zoom-review.mjs` uses its own fresh persistent Chromium profile under ignored `work/phase6b4`, changes only that profile’s native browser zoom and closes it afterwards. Native compositor screenshots avoid screenshot clipping at high browser zoom. The resulting CSS viewport and DPR are recorded alongside focus and overflow observations.

`profile-baseline.mjs` records initial loading shift sources and hidden workspace node counts. Run it only with the baseline server. `measure-performance.mjs` compares both artifacts using three runs each, alternating order. Stop other browser suites before performance measurement. These tools use the project’s existing Playwright and axe dependencies; they do not change application configuration or deployment settings.

Transient output lives in ignored `work/phase6b4`. Copy reviewed, non-private JSON into `../results/` deliberately; do not commit browser profiles, logs or test traces. Tool results require interpretation and visual/human review; they do not certify accessibility or analytical correctness.
