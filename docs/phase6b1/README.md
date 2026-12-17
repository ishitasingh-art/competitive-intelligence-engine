# Phase 6B.1 — Intelligence Briefing + Evidence Explorer

**Review date: 10 December 2026. Branch: `phase-6b1-editorial-briefing`.**

Implemented the approved Editorial Intelligence / Fieldnote direction in the production React application, with purposeful finding selection and contextual evidence inspection. This is a review branch: **no merge, deployment, live AI, paid usage or Phase 6B.2 work**.

**Verification:** 157 unit tests, 92 local browser tests and 10 Pages acceptance tests passed. No new dependencies; total gzip artifact increase: 4,420 bytes (2.85%).

The live portfolio remains the previously released application. These screenshots show the proposed implementation, served locally from the production Pages build.

![Intelligence Briefing, desktop](captures/briefing-viewport-1440.png)

## Review package

| Deliverable                         | Where to review                                                                                 |
| ----------------------------------- | ----------------------------------------------------------------------------------------------- |
| Intelligence Briefing               | [Implementation summary](IMPLEMENTATION.md), `src/components/briefing/IntelligenceBriefing.tsx` |
| Evidence Explorer                   | [Implementation summary](IMPLEMENTATION.md), `src/components/EvidenceViewer.tsx`                |
| Shared foundations                  | `src/fieldnote.css`, existing shared components                                                 |
| Interaction and accessibility tests | [Verification record](VERIFICATION.md), `tests/e2e/briefing.spec.ts`                            |
| Before/after desktop and mobile     | [Visual review](VISUAL_REVIEW.md), [comparison gallery](comparison.html)                        |
| Functional regression results       | [Verification record](VERIFICATION.md)                                                          |
| Bundle/performance comparison       | [Performance report](PERFORMANCE.md)                                                            |
| Implementation summary              | [Scope, behavior and preservation](IMPLEMENTATION.md)                                           |
| Known issues and UX limits          | [Outstanding review and limitations](NEXT_STEPS.md)                                             |
| Phase 6B.2 recommendations          | [Proposed next steps, not implemented](NEXT_STEPS.md)                                           |

## Try this branch locally

Use the existing Node 24.12+ and npm setup from the root README. No new dependencies, keys or backend are required.

```sh
git switch phase-6b1-editorial-briefing
npm ci
npm run dev
```

Select the Salesforce Commerce Cloud case study. On Market Overview, select a finding, expand its explanation and inspect its cited sources. Above 1099px the source dock leaves the briefing interactive. On smaller screens it becomes a modal with Escape/Close and focus return. Search remains scoped to the chosen citation group. The full Evidence library button opens all records.

For the deployment-shaped static build:

```sh
npm run build:pages
npm run preview:pages
```

Open `http://localhost:3001/competitive-intelligence-engine/`. This is a local preview, not a deployment. Do not run an ordinary build while inspecting or testing the Pages artifact.

All source assertions retain their original evidence, dates and limitations. Editorial prominence is authored source order, **not a new importance score or validated strategic ranking**. Automated checks and visual inspection do not establish human usability or factual correctness.
