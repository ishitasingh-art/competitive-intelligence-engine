# Performance assessment — accepted baseline versus readiness candidate

## Consistent conditions

Accepted `0f3e7a8` was built and frozen before readiness edits. Both artifacts use the same loopback Python gzip-9 server, exact repository subdirectory, Chromium **156.0.8078.79**, 1000px viewport height, reduced motion, fresh contexts, disabled HTTP cache, **4× CPU**, **150ms latency**, **200,000B/s download** and **93,750B/s upload**. Automated suites/builds finished before profiling. Runs alternate before/after order, three samples per variant per profile.

The six distinct profiles cover desktop briefing, positioning, GTM, AI Workspace, mobile GTM and mobile briefing/first presentation. A seventh paired run repeats Positioning because its initial median regressed. Both original and follow-up data are retained; the latter does not erase the first. The default synthetic curated project is used consistently for profiling; researched long-content correctness is tested separately. Total: **42 cold navigations** across seven paired runs.

FCP/LCP/CLS use browser observers before subsequent interactions. Source/selection measures run the actual handler and wait for two animation frames with state-commit assertions. First presentation entry includes the cold optional JS/CSS fetch and visible chapter commitment; strategic navigation includes the route change and story rendering. Chapter timing is a programmatic handler/commit measure, not physical input latency. These are small laboratory samples, not field Core Web Vitals, INP, real-device benchmarks or statistical proof of a causal regression/improvement.

## Initial loading

Medians, milliseconds. Positive deltas are slower. CLS was **0 in all 42 samples**.

| Profile                      | FCP baseline → candidate | LCP baseline → candidate | LCP delta |
| ---------------------------- | ------------------------ | ------------------------ | --------- |
| Briefing, 1440               | 2,040 → 1,876            | 2,896 → 2,460            | −436      |
| Briefing, 390                | 1,720 → 1,848            | 2,376 → 2,536            | **+160**  |
| Positioning, 1440, original  | 1,768 → 1,920            | 2,484 → 2,848            | **+364**  |
| Positioning, 1440, follow-up | 1,784 → 1,760            | 2,416 → 2,360            | −56       |
| GTM, 1440                    | 1,780 → 1,904            | 2,444 → 2,552            | **+108**  |
| GTM, 390                     | 1,852 → 1,792            | 2,508 → 2,488            | −20       |
| AI Workspace, 1440           | 2,192 → 2,156            | 2,192 → 2,156            | −36       |

The original Positioning +364ms (+14.7%) median prompted the matched repeat, which showed −56ms instead. Original LCP ranges overlap: baseline 2,304–2,808ms, candidate 2,576–3,144ms. The repeat shows substantial run variability and does not support attributing that initial change to the focus fixes. It also does not justify deleting the slower result. Mobile briefing +160ms and desktop GTM +108ms remain observed median regressions in their recorded runs.

## Evidence, selection, navigation and first presentation

| Interaction                           | Baseline median → candidate median (ms) | Observed change |
| ------------------------------------- | --------------------------------------- | --------------- |
| Desktop briefing evidence             | 214.6 → 193.6                           | −21.0           |
| Mobile briefing evidence modal        | 211.8 → 241.5                           | **+29.7**       |
| Desktop GTM evidence                  | 165.6 → 207.9                           | **+42.3**       |
| Mobile GTM evidence modal             | 228.7 → 198.3                           | −30.4           |
| Competitor selection, original        | 34.7 → 43.4                             | **+8.7**        |
| Competitor selection, follow-up       | 30.3 → 29.7                             | −0.6            |
| GTM story selection                   | 45.1 → 61.5                             | **+16.4**       |
| GTM reading entry                     | 36.0 → 31.2                             | −4.8            |
| Briefing → opportunity route, desktop | 233.6 → 231.9                           | −1.7            |
| Briefing → opportunity route, mobile  | 144.7 → 145.9                           | **+1.2**        |
| Cold presentation entry, desktop      | 483.9 → 476.9                           | −7.0            |
| Cold presentation entry, mobile       | 441.5 → 479.8                           | **+38.3**       |

**Mobile evidence deserves follow-up:** the candidate briefing samples are 190.1, 241.5 and **510.3ms**, versus 175.7–282.0ms on baseline. Mobile GTM candidate samples range 145.9–277.7ms, versus 179.9–338.3ms before. The half-second sample is retained, not hidden behind the better GTM median. First presentation entry on mobile ranges 474.6–489.4ms after, versus 437.6–459.7ms before; desktop ranges 472.8–539.7ms after versus 450.9–676.3ms before. This establishes measured behavior under these conditions, not a general responsiveness guarantee.

## Main-thread observations

The sum of recorded initial long-task durations (not standardized TBT) has these medians:

| Profile                           | Baseline → candidate (ms) |
| --------------------------------- | ------------------------- |
| Desktop briefing                  | 851 → 576                 |
| Mobile briefing                   | 608 → 624                 |
| Positioning, original / follow-up | 642 → 868 / 595 → 612     |
| Desktop GTM                       | 617 → 669                 |
| Mobile GTM                        | 682 → 675                 |
| AI Workspace                      | 648 → 635                 |

The longest initial task in desktop GTM rises from median 224 to 293ms under 4× CPU; mobile GTM falls from 290 to 265ms. Existing startup JavaScript remains significant on throttled hardware. No new runtime dependency or speculative route/architecture rewrite was made. Source inspection/selection timing above measures committed interaction paint; it does not isolate each function's CPU cost or establish field INP.

## Bundle and loading integrity

| Artifact measure                         | Baseline | Candidate     | Change                              |
| ---------------------------------------- | -------- | ------------- | ----------------------------------- |
| Static file count                        | 8        | 9             | One runtime licence text artifact   |
| All static bytes                         | 623,186  | 631,449       | +8,263                              |
| All gzip bytes                           | 176,359  | 178,022       | +1,663                              |
| New notice file raw / gzip               | —        | 6,448 / 1,150 | Not requested during normal startup |
| Non-presentation gzip, excluding notices | 169,036  | 169,552       | +516 (~0.31%)                       |
| Optional presentation JS + CSS gzip      | 7,323    | 7,320         | −3                                  |

The remaining runtime gzip change across all assets, excluding notices, is +513 bytes. Presentation stays optional/lazy; data and provider restrictions are preserved. Existing regression tests verify that the optional assets load on entry and that chunk failure offers safe return. The loading shell remains stable in all recorded startup samples; no startup CLS fix or animation was needed in this phase.

## Decision and next evidence

**No overall speed-up claim.** The data show mixed medians, one non-reproduced larger Positioning slowdown, modest observed interaction regressions and a mobile modal outlier. None supports an architectural rewrite or removing accessibility fixes. No performance optimization was applied without a demonstrated cause.

Record these as R9: owner review/acceptance of the measured limits, with focused follow-up on a supported second host and real mobile hardware before broader performance claims. A future investigation should retain the same protocol, inspect CPU traces around the briefing modal's long sample and compare enough repeated runs to separate scheduling variance from reproducible work. Correctness tests are green in Chromium, but they do not eliminate latency risk. No product SLO or field traffic sample has been established.

[Raw paired samples and summary](results/performance-summary.json), [bundle inventory](results/bundle.json) and [reproduction instructions](tools/README.md) preserve the evidence. Individual `performance-*.json` files retain every run, timing, task list, profile and selection rectangle.
