# Focused performance investigation

## Evidence and implementation decision

The accepted `87520f9` Pages artifact was frozen before editing. Chromium CDP traces capture cold startup, Evidence Explorer opening, first presentation entry, chapter navigation and return-to-opportunity navigation at 390 and 1440×1000. Three runs per width/variant use 4× CPU, 150ms latency, 200,000B/s down, 93,750B/s up, fresh contexts, disabled cache and reduced motion. Six baseline and six candidate traces retain timeline events and V8 CPU samples as compressed JSON, with summaries in `results/traces-before.json` and `traces-after.json`.

A prominent baseline CPU sample maps to `formatDate`: every label constructs a new `Intl.DateTimeFormat`. The same locale/calendar/time-zone options were being recreated across source labels and re-renders. The only production change reuses one formatter with **the exact same `en-GB`, numeric day/year, short month and UTC options**. Date parsing, calculations, source data and report content are unchanged. Regression tests cover leap/calendar dates, repeated labels, invalid-date rejection and both actual accepted-artifact report digests.

An isolated 4× CPU diagnostic of 200 date labels measured repeated construction at 462.0/205.2/193.0ms versus reuse at 0.9/3.1/2.3ms, with identical outputs. This microbenchmark confirms the constructor cost; it is not an application-wide speed-up or user time-saving claim.

## Paired application measurements without tracing

The Phase 7 timing helper is reused, pointing to accepted port 3017 and candidate port 3018. Three counterbalanced cold samples per variant/profile retain all runs. Two-animation-frame handler/commit timings differ from trace runs' Playwright interaction overhead; do not combine the two methods.

| Median (ms)                     | Accepted → candidate          |
| ------------------------------- | ----------------------------- |
| Mobile source opening           | 188.7 → 170.7                 |
| Desktop source opening          | 226.7 → 174.9                 |
| Mobile cold presentation entry  | 454.2 → 447.8                 |
| Desktop cold presentation entry | 443.0 → 436.1                 |
| Mobile initial FCP / LCP        | 1,752 → 1,824 / 2,424 → 2,396 |
| Desktop initial FCP / LCP       | 1,852 → 1,880 / 2,552 → 2,552 |

CLS is **zero in every paired startup sample**. FCP medians regress modestly; LCP is similar. Cold entry improvements are small, not evidence of a large loading improvement. All raw samples remain in `results/performance-overview-*.json`; three runs cannot establish statistical significance or field Core Web Vitals/INP.

## Trace observations, including regressions

| Instrumented interaction median (ms) | Mobile before → after | Desktop before → after |
| ------------------------------------ | --------------------- | ---------------------- |
| Evidence opening                     | 451.6 → **544.1**     | 454.7 → 373.0          |
| Cold presentation entry              | 569.5 → **570.2**     | 574.7 → 535.9          |
| Chapter selection                    | 216.6 → 199.2         | 218.0 → 177.4          |
| Strategic route navigation           | 208.7 → **227.9**     | 225.9 → 174.6          |

The mobile trace regressions are not discarded because the untraced source median improved. Tracing, CPU sampling, action auto-wait and fresh-process variation materially affect these small samples. The optimization has a demonstrated repeated-constructor mechanism and preserves behavior; it does **not** eliminate mobile latency variance or justify a universal responsiveness claim.

Evidence opening still incurs scripting, style recalculation and native layout/focus work. For example, the median mobile evidence interval's recorded FunctionCall total rises 198.3→247.7ms and UpdateLayoutTree 86.5→106.3ms in instrumented runs, while desktop totals fall. Timeline events can nest/overlap; do not sum categories as TBT. Minified CPU names were mapped using exact bundle line/column context, not guessed React component names. Remaining native focus/layout work has not been isolated to a safe additional optimization.

The workspace is observed **hidden, inert, `display:none`, zero layout rectangles** during presentation in all trace samples. Code review confirms local chapter state stays inside presentation; this does not prove zero hidden React bookkeeping, but supplies no evidence for unmounting the workspace. Unsaved inputs and inspector state must remain reversible. No speculative memoization, unmounting, route rewrite, provider/dependency change or loading animation was added.

## Remaining risk and reproducibility

Performance risk is reduced at the known formatter hot spot but remains **mixed**, especially mobile evidence inspection. Confirm on real devices and inspect more native layout/focus samples before claiming consistent latency improvement. Do not remove accessibility/focus behavior for a benchmark.

`tools/trace-performance.mjs` records traces; `tools/measure-performance.mjs` repeats the paired Phase 7 method. Use `TRACE_LABEL=before/after`, `TRACE_URL` for frozen/current builds, and the existing loopback gzip-9 server. Stop other browser suites/builds before profiling. Raw traces contain only isolated synthetic/public demo contexts; they are diagnostic artifacts, not customer telemetry. No paid provider or live research request ran.
