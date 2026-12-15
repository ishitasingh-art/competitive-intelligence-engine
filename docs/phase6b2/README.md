# Phase 6B.2 — Interactive Competitive Intelligence

The approved Fieldnote experience now connects competitor selection, strategic identity and evidence inspection. Built on `phase-6b1-editorial-briefing` (`7b0a2d8`), on its own review branch: **`phase-6b2-interactive-intelligence`**.

**No merge, deployment, paid/live AI or Phase 6B.3 work.** The public website remains the previously released application. The images here show local production-build review, not a newly deployed feature.

**Verification:** 162 unit tests, 108 local browser tests and 10 Pages acceptance tests passed. The 24 expanded-state accessibility/layout scans report no violations or incomplete checks. No dependencies added; compressed static artifact increase: 4,138 bytes (2.60%).

![Interactive landscape and Messaging DNA](captures/after-positioning-1440-viewport.png)

## Deliverables

| Deliverable                          | Review                                                                                             |
| ------------------------------------ | -------------------------------------------------------------------------------------------------- |
| 1. Interactive Competitive Landscape | [Implementation](IMPLEMENTATION.md), `src/components/landscape/CompetitiveLandscape.tsx`           |
| 2. Messaging DNA                     | [Implementation](IMPLEMENTATION.md), [selected Shopify identity](captures/after-dna-1440.png)      |
| 3. Connected company selection       | [Implementation](IMPLEMENTATION.md), one state in Positioning & Messaging                          |
| 4. Evidence Gap Explorer             | [Stored synthetic conflict](captures/after-conflict-1440.png), [implementation](IMPLEMENTATION.md) |
| 5. Responsive desktop/mobile         | [Desktop, tablet and phone comparison](VISUAL_REVIEW.md)                                           |
| 6. Interaction/accessibility tests   | [Verification and preservation report](VERIFICATION.md)                                            |
| 7. Before-and-after screenshots      | [Visual review](VISUAL_REVIEW.md), [local HTML gallery](comparison.html)                           |
| 8. Performance comparison            | [Bundle, timing and layout observations](PERFORMANCE.md)                                           |
| 9. Functional preservation           | [Verification and scope evidence](VERIFICATION.md)                                                 |
| 10. Implementation summary           | [Architecture and behavior](IMPLEMENTATION.md), [known limits](LIMITATIONS.md)                     |

## Try this review branch

Use the existing Node 24.12+ and npm setup. No new packages, provider key or backend are needed.

```sh
git switch phase-6b2-interactive-intelligence
npm ci
npm run dev
```

In **Positioning & Messaging**, choose the public-source commerce project. Select companies on the map or list, inspect the headline/themes/rationale, and open a company’s sources. On desktop, change company while the dock is open to see its owned source group update. On phones the full list leads into Messaging DNA; source inspection remains a native modal.

In **Competitor Benchmarking**, the existing comparison table and filters remain. Scroll to Evidence Gap Explorer. Try the synthetic project’s conflicting state and inspect OL-04. Switch to the researched project to inspect its genuine stored unknowns. An empty conflict filter means no matching records, not verified absence of contradictions.

For the deployment-shaped local artifact:

```sh
npm run build:pages
npm run preview:pages
```

Open `http://localhost:3001/competitive-intelligence-engine/`. Do not run an ordinary build while reviewing/testing the Pages artifact. The live integration remains disabled in this static mode.

Coordinates remain subjective editorial layout. Themes have equal visual emphasis and no numerical weights. Research data, source dates, excerpts and classifications are unchanged. Automated tests and developer visual inspection do not substitute for human strategic judgment or a usability study.
