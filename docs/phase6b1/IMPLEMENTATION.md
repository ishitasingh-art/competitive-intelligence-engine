# Phase 6B.1 implementation summary

## Product behavior

The overview now opens with an existing research interpretation rather than a row of metrics. A large editorial headline, supporting body and cited source group form the main story. A selectable rail shows the other existing findings; its active state, keyboard behavior and source references are explicit. The original first finding is selected initially. No algorithm ranks strategic importance.

The two synthetic observations previously embedded in Overview are moved without changing their text or source IDs into `src/lib/presentation/briefing.ts`. The commerce case study uses `project.overviewInsights` directly in its stored order. There is no new summary, score, confidence assessment or research claim.

The original full landscape summary remains in a native expandable disclosure. The metrics become a supporting fact strip, followed by the original competitor profiles, coverage, prices, opportunity entry point, research limitations and module navigation. “How to read this finding” expands general interpretation guidance; it does not manufacture further analysis.

## Evidence alongside the finding

`EvidenceViewer` retains the existing component boundary and source selection callback. It now uses a native dialog in two modes:

- At 1100px and wider, `show()` creates a nonmodal right dock. The main content reflows, remains interactive and can switch the open source group when the finding changes.
- Below 1100px, `showModal()` creates the modal experience, makes background content inert and locks background body scrolling. Close and Escape restore the source trigger when it still exists; navigation closes stale context and focuses the route content.
- Resizing across the breakpoint preserves search and focused controls. A different citation group resets search, selected source and panel scroll. A fresh source request cancels a pending close transition.

Exact stored excerpts and limitations precede the source URL, dates and full metadata. Synthetic `.example` identifiers remain plain text. Public source links retain safe new-tab attributes. Source company ownership, kinds, verification status and limitations are preserved.

`src/lib/presentation/evidence-uses.ts` makes an explicit citation index across company profiles, claims, overview, positioning narrative, opportunities, recommendations and battlecards. It follows only stored evidence IDs. “Cites” means a record references the source; it does not mean the source proves the interpretation or creates a causal relationship. Claim classifications retain the existing trust labels, including conflicting states.

## Fieldnote foundations

`src/fieldnote.css` is an additive layer over the existing stylesheet. It establishes paper, surface, ink, muted, accent, context and border tokens; shared spacing and source-width conventions; typography, button states, navigation, surfaces and visible focus. System sans-serif, Georgia and monospace need no font requests or installations. Existing component APIs and routes remain intact.

Motion is limited to color/state feedback and short dock translations: 180ms opening, 140ms closing. Analytical text is never opacity-gated or delayed. Reduced motion disables animation and transitions and dismisses immediately. Native disclosures keep content available without JavaScript animation.

Citation buttons now use an internal right arrow, differentiating them from external-link arrows. Existing labelled controls in Benchmarking, Battlecards and Recommendations receive semantic `group` roles to make their labels valid and useful. Their analytical behavior is unchanged.

## Preservation boundaries

No changes to analytical calculations, fixture data, models, validators, source excerpts, AI provider/transport, local API, ledger/spending controls, local draft persistence, export/privacy logic, dependencies, lockfile, routes, deployment workflow, licence or upstream attribution. Existing tests are retained unchanged; new tests supplement them.

No map, Messaging DNA, new competitor selection system, reading/presentation mode, Strategy Workspace or Report Builder has been built. The shared visual foundations affect the existing modules; those modules have not received the later planned experience redesigns.

The implementation is intentionally incremental. The additive CSS avoids rebuilding every view in this slice; consolidating the legacy stylesheet can follow once the wider experience is approved, with regression coverage retained.
