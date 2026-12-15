# Performance comparison

## Profile before changing performance behavior

Built and froze commit `4808fe8` before editing production source. Six fresh cold-load observations (three each of overview and GTM) used Chromium, 1440×1000, 4× CPU throttling, 150ms latency, 200,000B/s download, 93,750B/s upload, gzip level 9, disabled cache and reduced motion.

GTM startup CLS was **0.0517 in all three baseline runs**; overview was **0.050481 in all three**. LayoutShift source records identify the footer moving out of the initial viewport as the short loading panel is replaced. [Initial profile and source rectangles](results/baseline-profile.json).

The loading shell now reserves at least one small viewport height while keeping its status near the top. Strategy phone heading rules are selected from the route before data arrives. This targets measured geometry rather than adding arbitrary timers, transitions or speculative route rewrites.

## Paired final comparison

All runs use the default **synthetic workspace** for consistent startup data (the screenshot review separately uses the researched commerce workspace). The browser is Chromium 156.0.8078.79. Medians below are milliseconds, three runs per artifact. CLS was identical across the three runs of each variant.

| Route / viewport                | FCP before → after | LCP before → after | CLS before → after  | Largest startup task before → after |
| ------------------------------- | ------------------ | ------------------ | ------------------- | ----------------------------------- |
| Intelligence Briefing / desktop | 1712 → 1612        | 2344 → 2292        | 0.050481 → 0.000000 | 204 → 210                           |
| GTM / desktop                   | 1704 → 1752        | 2360 → 2376        | 0.051700 → 0.000000 | 221 → 281                           |
| Battlecards / desktop           | 1620 → 1692        | 2136 → 2236        | 0.017149 → 0.000000 | 195 → 210                           |
| AI Workspace / desktop          | 1744 → 1744        | 1744 → 1744        | 0.000000 → 0.000000 | 215 → 195                           |
| GTM / mobile                    | 1652 → 1648        | 2240 → 2348        | 0.365128 → 0.000000 | 194 → 212                           |

| Interaction (two animation frames)           | Before median | After median |
| -------------------------------------------- | ------------- | ------------ |
| Intelligence Briefing / desktop: source open | 158.6         | 135.7        |
| GTM / desktop: source open                   | 165.0         | 135.9        |
| GTM / desktop: story selection               | 40.5          | 50.9         |
| GTM / desktop: reading entry                 | 32.3          | 27.1         |
| GTM / desktop: reading exit                  | 31.6          | 37.7         |
| Battlecards / desktop: source open           | 127.5         | 130.7        |
| GTM / mobile: source open                    | 153.5         | 212.5        |

The confirmed improvement is startup stability: GTM desktop **0.0517 → 0**, mobile **0.365128 → 0**, with the briefing and Battlecards also reaching zero in this sample. AI startup CLS remains zero. Phone gains align with both the reserved loading footprint and the route-driven strategy header.

Timing deltas are mixed. The mobile source-open observation increases from about 154ms to 213ms, and the median largest GTM desktop startup task rises from 221ms to 281ms under 4× CPU throttling. These observations remain a follow-up measurement concern, not a proven causal diagnosis or a reason to rewrite route loading. Desktop source opening improves in the GTM sample; other timings vary. No general speedup or INP improvement is claimed. Repeat on intended hardware before setting a performance guarantee.

An initial overview batch overlapped the tail of formatting/lint work and was discarded from this comparison. The published overview batch was repeated after those tasks and the other browser suites stopped. No performance-driven source changes were made after the loading-shell/heading fix. [Raw paired results](results/) retain every run used in the tables.

These are laboratory observations, not field Core Web Vitals or promises for other machines. FCP/LCP and long tasks vary; three runs per variant support a directional comparison, not statistical significance. The two artifacts use the same local gzip server, browser, viewport, data defaults and network/CPU settings. Run order alternates before/after to reduce ordering bias.

Source-open and strategy-selection timings measure dispatch to two animation frames with DOM assertions. They are **not INP**, user-perceived task-completion time or evidence that strategic recommendations are better. Strategy selector geometry can change as the selected original title changes length; no equal-height container or invented data is used to conceal it.

## Bundle and loading decisions

All six public static files: baseline **583,191 bytes raw / 167,148 gzip9**; refined **590,303 raw / 168,131 gzip9**. Increase: **7,112 raw bytes (1.22%) / 983 compressed bytes (0.59%)**. [Per-file sizes and hashes](results/bundles.json).

No new dependencies, font downloads, backend requests, route imports or deployment changes. Existing stylesheets reuse Fieldnote tokens; the matrix and older sales/research surfaces replace hardcoded legacy colors. Repeated decorative panel treatments are reduced without creating another stylesheet or component abstraction.

The initial profile counted 76 hidden AI Workspace nodes. That count alone did not demonstrate material main-thread cost. Changing mounting or import boundaries risks unsaved inputs and local-draft behavior; those boundaries remain unchanged. New regression coverage confirms unsaved fields survive navigation without writing a draft.

The in-flow reading toolbar also removes scroll-time overlap without animation or scroll-event handlers. The drawer retains its existing transform transition, with immediate visibility for correct focus; reduced motion disables transitions.

## Reproduction

Use the locked dependencies and Node 24. Build `4808fe8` in a separate detached worktree and preserve its `dist` before building this branch. Serve both builds under `/competitive-intelligence-engine/` using the same [existing gzip helper](../phase6b1/tools/serve-perf.py), on loopback ports 3010 and 3011 respectively. The default directories used here were `work/phase6b4/before-site/competitive-intelligence-engine` and `work/phase6b4/after-site/competitive-intelligence-engine`, each pointing to the appropriate artifact.

```sh
PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH=/usr/bin/chromium REVIEW_ROUTE=recommendations node docs/phase6b4/tools/measure-performance.mjs
PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH=/usr/bin/chromium REVIEW_ROUTE=recommendations MEASURE_WIDTH=390 node docs/phase6b4/tools/measure-performance.mjs
```

Repeat with `REVIEW_ROUTE=overview`, `battlecards` or `ai-workspace`. Run measurements with other browser suites and CPU-heavy verification stopped. Results go to ignored `work/phase6b4`; reviewed JSON is copied to `results/`. Ports and browser executable can be overridden through the helper’s environment variables. Keep build variants and settings consistent when comparing.
