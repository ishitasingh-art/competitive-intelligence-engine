# Phase 6B.3 — Strategic storytelling & GTM experience

The approved Fieldnote experience now turns existing opportunities and GTM recommendations into selectable, evidence-led strategic stories, with optional reading mode.

**Review branch:** `phase-6b3-strategic-storytelling`, directly from approved `b9a5cf4`. **No merge, deployment, paid/live AI or presentation mode.** Screenshots show the locally served production Pages build; the live release is not updated.

**Verification:** 167 unit tests, 126 local browser tests and 10 Pages tests passed. All 48 expanded-state scans have zero violations/overflow; 36 retain incomplete contrast findings for manual toolbar-overlap review. No dependencies added; compressed artifact increase: 3,746 bytes (2.29%). See the measured CLS/source-opening trade-offs in the performance report.

![Opportunity Stories](captures/after-opportunities-1440-viewport.png)

## Ten deliverables

| Deliverable                          | Review                                                                                                                  |
| ------------------------------------ | ----------------------------------------------------------------------------------------------------------------------- |
| 1. Opportunity Stories               | [Implementation](IMPLEMENTATION.md), [desktop story](captures/after-opportunities-1440.png)                             |
| 2. GTM Action Studio                 | [Implementation](IMPLEMENTATION.md), [desktop action](captures/after-recommendations-1440.png)                          |
| 3. Strategic storytelling components | [Narrative/data mapping](IMPLEMENTATION.md), `src/components/strategy`                                                  |
| 4. Optional reading mode             | [Opportunity reading](captures/reading-opportunities-1440.png), [GTM reading](captures/reading-recommendations-390.png) |
| 5. Responsive desktop/mobile         | [Visual review](VISUAL_REVIEW.md)                                                                                       |
| 6. Accessibility/interaction tests   | [Verification](VERIFICATION.md)                                                                                         |
| 7. Before/after screenshots          | [Visual review](VISUAL_REVIEW.md), [local gallery](comparison.html)                                                     |
| 8. Performance comparison            | [Measurements and limits](PERFORMANCE.md)                                                                               |
| 9. Functional preservation           | [Verification/scope report](VERIFICATION.md)                                                                            |
| 10. Implementation summary           | [Components and decisions](IMPLEMENTATION.md), [remaining limits](LIMITATIONS.md)                                       |

## Try the branch

Use the existing Node 24.12+ and npm setup. No new dependencies, key or backend are required.

```sh
git switch phase-6b3-strategic-storytelling
npm ci
npm run dev
```

In **Opportunity Intelligence**, select a story or filter its existing confidence. Review the hypothesis, confidence rationale, assumption and validation requirement. Inspect the explicit evidence group or a single source from its metadata disclosure.

In **GTM Recommendations**, filter a category or select a recommendation. Inspect its rationale, audience availability, original priority/effort and proposed action. Expand the experiment and metric: they remain proposals, not results.

Try **Enter reading mode**, select another story, inspect evidence, then exit using its button or Escape. Source dialogs take Escape precedence. Project/route changes reset reading mode; exports remain complete project reports.

For the deployment-shaped local artifact:

```sh
npm run build:pages
npm run preview:pages
```

Open `http://localhost:3001/competitive-intelligence-engine/`. Do not run an ordinary build while inspecting/testing the Pages artifact. This is a local preview; no deployment is authorised.

Stored gaps remain explicit: no inferred audience, impact estimate, confidence or cross-record causal chain is added. Research records, dates, excerpts, classifications, priorities, calculations, privacy/drafts and exports are preserved. Automated verification and developer visual inspection remain distinct from human usability and strategic validation.
