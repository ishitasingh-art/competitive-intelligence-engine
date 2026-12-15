# Experience quality rubric and review worksheet

> Phase 6A · 10 December 2026 · Research and isolated concepts only. Review target: v1.0.0 / `9b3faa0`. No production redesign, dependencies, paid AI or deployment changes.

## Evaluate tasks and understanding before assigning a design score

The prototype and baseline are not scored as “9/10 premium.” Automated checks measure rendering properties, not sophistication or usefulness. Human reviewers should record task behavior, excerpts of explanation, errors and corrections. Target criteria below are **proposed acceptance goals**, not observed user results.

## Shared anchored scale

Use this 1–5 scale **per dimension with evidence**, not an averaged release score:

1. **Blocks or misleads:** task cannot be completed, required information is inaccessible or user draws a materially false conclusion.
2. **Needs substantial help:** completion requires moderator instruction/repeated searching; important distinction or control is missed.
3. **Works with friction:** task completes without substantive help, but a detour, rereading or ambiguity needs correction.
4. **Clear and effective:** user completes the task independently, explains the relevant distinction correctly and identifies the supporting record.
5. **Clear across variations:** level 4 holds across relevant project/state/device/assistive modes, without requiring extra explanation; reviewer can cite repeatable evidence.

For visual/brand dimensions, use the same anchoring logic: 1 = hierarchy/identity obstructs or miscommunicates; 3 = usable but inconsistent/generic; 5 = coherent, distinguishable and purposeful across reviewed screens. Record named visual reasons and blind preference comments; an AI opinion alone is insufficient. Accessibility/function failures cannot be offset by a high aesthetic score. N/A requires a reason; it is not automatically 5.

## Dimensions, tasks and observable criteria

| Dimension                | Representative task / reviewer question                                                                   | Proposed success criterion                                                                                                                                      |
| ------------------------ | --------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Visual sophistication    | Inspect briefing, table, source and phone screen; explain why contrast/type/layout vary                   | Coherent hierarchy and intentional density; no decorative visual competes with required content; reviewers cite concrete examples                               |
| Brand distinctiveness    | Compare unbranded crops with generic dashboard references                                                 | Reviewers identify the editorial/inspectable character without relying on a logo or borrowed brand motif; record disagreement                                   |
| Insight discoverability  | “What is the most important finding on this page?”                                                        | Existing editor-selected finding visible in first viewport; participant locates it within 15 seconds without prompting                                          |
| Reading engagement       | Read a finding and choose whether to inspect support or next validation                                   | Can summarize implication in own words and deliberately follow one meaningful detail; distinguish curiosity from confusion, not dwell time alone                |
| Analytical comprehension | Explain 85% coverage, a vendor claim and an opportunity confidence label                                  | Participant does not equate coverage with truth or confidence with demand; no critical misinterpretation                                                        |
| Interaction usefulness   | Select Adobe, inspect the unresolved requirement and source                                               | Selection produces relevant actual content; no motion/interaction is required purely to decorate                                                                |
| Navigation efficiency    | Move from comparison to a related module and return                                                       | Correct project retained during navigation; no dead end; record steps/errors/time rather than a guessed “efficiency” rating                                     |
| Evidence traceability    | Open SF-02 from a claim, identify excerpt/date/company/limitation, then return                            | One citation action opens evidence; close returns to the originating control; user explains the source's scope                                                  |
| Accessibility            | Complete source/selection task by keyboard; manually test screen reader/zoom/reduced motion               | No trap/lost focus; named controls and equivalent text/list; no hidden critical caveat; no serious/critical automated violation plus manual review              |
| Responsiveness           | Repeat at 320/390/768/1440px and 200% text zoom                                                           | No page overflow, overlap or lost controls; contained labelled comparison scroll is allowed; all text/tasks reachable                                           |
| Performance              | Load the built site under a fixed device/network profile and operate a filter/panel                       | Proposed field targets LCP ≤2.5s, INP ≤200ms, CLS ≤0.1 at p75 when real field data exists; lab profile reported separately; no main-thread long-task regression |
| Functional preservation  | Switch origin/project, filter gaps, import malformed data, restore/delete draft, export and try public AI | Existing validators/exports/trust states preserved; public AI cannot activate; no real provider calls or private data uploads                                   |

The time targets are hypotheses to refine after baseline task observation. WCAG targets and performance metrics need actual measurements; prototype screenshots do not establish field performance or complete conformance.

## Proposed bundle/interaction gates

Retain the existing initial entry JS local-gzip baseline (128,393 bytes) as a reference. First CSS/markup slice should avoid a meaningful JS increase; investigate >10% growth. Provisional total compressed static asset ceiling: 200kB, measured consistently against the current roughly 155kB local-gzip inventory, not claimed actual network transfer. Lazy charts/motion must justify their measured route delta; do not hide regressions through changed compression settings.

No user-facing fake progress. All transitions have a reduced-motion equivalent, and content is readable without animation. Text opacity stays at 1 during source/insight transitions.

## Formative study protocol

Suggested five target-role participants; consent to local note taking; no sensitive research. Same public/synthetic dataset, counterbalanced baseline/concept order. Tasks: identify lead finding; explain coverage; inspect SF-02; compare approval uncertainty; choose a validation question; present one recommendation without stating proposed metrics as achieved. Record assistance and incorrect interpretations before discussing appearance. Test keyboard/screen-reader participants rather than using automated scans as a proxy for them.

Small sample: directional qualitative learning only. Do not report “80% more engaging,” time savings or improved conversion from it. No participant sessions have been conducted in Phase 6A.

## Per-session worksheet

- Reviewer / participant code / role / date / consent: ____________________
- Build commit / concept / viewport / input and assistive mode: ____________________
- Task and expected evidence/answer: ____________________
- Completion / assistance / steps / observed time / mistakes: ____________________
- Participant explanation (quote); supporting record IDs: ____________________
- Alternative explanation or uncertainty noticed/missed: ____________________
- Dimension score (1–5 or N/A) **and observed evidence**: ____________________
- Comments / proposed correction / severity / owner: ____________________
- Retest result and retained original notes: ____________________

## Decision rule

Do not approve a direction with unresolved false analytical implications, provenance loss, keyboard blocking, broken exports or live-AI exposure. Choose the strongest direction by observed task comprehension/traceability and coherent visual reasons. Keep preference disagreements and unresolved results visible. Owner approval of 6A is authorization to begin the agreed 6B slice, not an assertion that the design or model has been validated.
