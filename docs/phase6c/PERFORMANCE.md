# Performance comparison with Phase 6B.4

## Baseline and method

The accepted `0ae761d` production Pages artifact was built and frozen before implementation. Both variants are served under the same project path with the same local Python gzip-9 server. Paired measurements use Chromium, 1440×1000 (and a separate 390×1000 GTM run), 4× CPU throttling, 150ms latency, 200,000B/s download, 93,750B/s upload, fresh contexts, disabled HTTP cache and reduced motion. Three runs per build alternate before/after order. Startup data uses the default synthetic workspace; screenshots use the public-source commerce case study.

Measurements run after the other browser suites and heavy verification have stopped. Raw records retain every published run. Medians are descriptive laboratory observations, not field Core Web Vitals, statistical significance or a performance guarantee.

## Results

All startup CLS observations are **0** in both artifacts. Values below are medians in milliseconds, three runs per artifact.

| Route / viewport                | FCP before → after | LCP before → after | Median largest startup task before → after | Source-open paint before → after |
| ------------------------------- | ------------------ | ------------------ | ------------------------------------------ | -------------------------------- |
| Intelligence Briefing / desktop | 1876 → 1780        | 2460 → 2400        | 237 → 235                                  | 177.8 → 170.8                    |
| GTM / desktop                   | 1784 → 1704        | 2372 → 2300        | 229 → 213                                  | 156.0 → 197.8                    |
| AI Workspace / desktop          | 1804 → 1852        | 1804 → 1852        | 259 → 251                                  | Not applicable                   |
| GTM / mobile                    | 1744 → 1756        | 2308 → 2384        | 235 → 251                                  | 187.9 → 228.6                    |

Startup LCP deltas are −60ms for the briefing, −72ms for desktop GTM, +48ms for AI Workspace and +76ms for mobile GTM. These small, mixed deltas do not establish a general speedup or a notable loading regression in this sample. Every published startup CLS sample remains zero, preserving the Phase 6B.4 stability fix. Source and long-task observations are reported above rather than treated as INP or hidden behind a composite score.

## Optional loading and interaction cost

Presentation Mode is a separate lazy JS/CSS chunk. Public acceptance checks verify neither asset is requested before entry and that both load on demand. The existing workspace remains mounted to preserve selected records, disclosures, scroll context, drafts and unsaved form input.

New mode, refined build only (three runs):

| Interaction                      | Median milliseconds |
| -------------------------------- | ------------------- |
| First entry, uncached lazy chunk | 485.9               |
| Chapter change                   | 96.8                |
| Exit and workspace restoration   | 93.1                |

Entry measurements cover dispatch through lazy loading and at least two animation frames after the chapter heading appears. Chapter/exit/source measurements use dispatch to two animation frames with DOM assertions. They are not INP or a measure of research quality. No nonexistent Phase 6B.4 Presentation Mode timing is invented.

There is no animation runtime, new dependency, route-level rewrite or analytical computation. Chapters project existing records and reuse existing components. The only native scrolling is focus restoration, with no scroll listeners or autoplay.

## Bundle

| Public static artifacts                      | Baseline    | Refined | Change          |
| -------------------------------------------- | ----------- | ------- | --------------- |
| Entire build, raw bytes                      | 590,303     | 623,186 | +32,883 (5.57%) |
| Entire build, gzip-9 bytes                   | 168,131     | 176,359 | +8,228 (4.89%)  |
| All non-presentation files, gzip-9 bytes     | 168,131     | 169,036 | +905 (0.54%)    |
| Optional presentation JS + CSS, gzip-9 bytes | Not present | 7,323   | On entry only   |

The non-presentation row is a file-size aggregate, not a claim that every file transfers on every initial route. The optional payload is 7.15 KiB compressed. [Per-file sizes, hashes and optional-file markers](results/bundles.json).

The complete optional payload and default entry payload are reported separately. CSS and JS growth are an implementation cost, not a speed improvement. Protected dependency and deployment files remain unchanged.

### Source interaction follow-up

The cold GTM source-open medians increased by about 42ms on desktop and 41ms on mobile. Raw ranges overlap: desktop before 144–182ms / after 125–309ms; mobile before 184–237ms / after 169–286ms. This was investigated rather than treated as a general loading regression. The presentation chunks are not loaded for these workspace source interactions (also verified by the public acceptance test).

A separate nine-toggle probe per build/viewport retained the same CPU/network settings and fresh contexts, then measured consecutive source openings:

| Viewport | Before median ms | After median ms |
| -------- | ---------------- | --------------- |
| 1440px   | 102.1            | 66.2            |
| 390px    | 70.7             | 81.1            |

Warm desktop behavior changes direction from the cold sample; warm mobile is about 10ms slower in this probe. These observations do not isolate a causal implementation regression or prove parity. No speculative route or rendering rewrite was made. First-open source performance and intended-device measurements remain follow-up items. Warm toggles are not independent cold loads and are not INP. [Raw probe](results/source-interaction-probe.json), [reproduction helper](tools/probe-source-performance.mjs).

## Interpretation and follow-up

Any observed regressions are retained in the comparison rather than discarded for a favorable number. Samples vary with a shared cloud machine and throttled CPU. Repeat on intended hardware, particularly the phone source modal and long final boundaries chapter, before setting a user-facing performance guarantee. No broad speedup is claimed.

See [review tools](tools/README.md) for reproduction and [raw results](results/) for all measurements.
