# Phase 6B.2 implementation summary

The approved Fieldnote foundation now supports an explorable positioning experience: choose a company, inspect its strategic identity, follow its evidence, and examine unresolved research. This is implemented React UI on `phase-6b2-interactive-intelligence`, derived directly from Phase 6B.1 commit `7b0a2d8`. No merge, deployment or later-phase work is included.

## Interactive Competitive Landscape

`src/components/landscape/CompetitiveLandscape.tsx` replaces the static positioning image with native company buttons on a CSS plot. Each button uses the exact stored `selfServe` and `flexibility` percentages. Coordinates are neither recomputed nor ranked. The original axis meanings, subjective-placement warning and complete researched methodology/rationales remain available.

Pressed states, focus rings, company initials, names in the adjacent list and a selected indicator identify the current company without relying on color alone. Mouse, Enter/Space and native touch activation use the same React selection callback. The accessible list remains available on desktop and tablet as well as mobile.

The plot uses opaque Fieldnote surfaces, readable text and CSS graphical indicators rather than gradient-backed text or ambiguous circle glyphs. This addresses the previous chart’s unresolved automated contrast review without suppressing axe rules. Configured automated checks and basic contrast review are not full accessibility certification.

## Messaging DNA

`src/components/landscape/MessagingDNA.tsx` presents one selected company as an editorial composition, rather than another grid of company cards:

- Exact stored primary headline, with vendor-language or synthetic attribution.
- Existing archetype and audience.
- Equal-spaced, connected messaging threads using the existing theme strings and order. No weights, sentiment or semantic similarity values.
- Existing company positioning rationale. The synthetic project has no separate rationale field, so its existing profile description is explicitly presented as the stored positioning story.
- Existing strengths and watchouts, labelled as interpretation and validation limits.
- Company source group near the headline, with exact IDs and the Phase 6B.1 Evidence Explorer.
- Expandable source/interpretation limitations.

The company-specific rationale updates with selection. The existing project-level proposed messaging and caveat remain below the exploration area, explicitly labelled as **our baseline strategy**, so selecting a rival cannot misattribute the Salesforce/Northstar recommendation to it. The original methodology disclosure still contains all stored company rationales.

## Connected selection and evidence

`src/modules/Positioning.tsx` owns one selected company ID, initially the project baseline. The plot, list, Messaging DNA and rationale all receive that same company. Selection requires no route change or reload. A project key in `App` resets this local selection on project change; no new persisted state or draft field is introduced.

If the evidence dock is already open, company selection passes the new company’s existing evidence IDs to it. If closed, it stays closed. The existing dock manages scope reset, responsive modality, focus return, Escape, safe URLs and exact excerpts. Its citation index is reused unchanged, including existing claim, overview, narrative, opportunity, recommendation and battlecard references. Company-group citations do not establish independent proof of every messaging interpretation.

The selection is local to Positioning & Messaging. Leaving that module and returning starts again at the baseline. Gap filters are independent research filters in Benchmarking; this slice does not introduce global cross-route selection or draft persistence.

## Evidence Gap Explorer

`src/components/landscape/EvidenceGapExplorer.tsx` adds a research-focused view after the existing comparison table and pricing guidance. The table, its category filters and **Show evidence gaps** behavior are retained.

The small pure helper `src/lib/presentation/research-gaps.ts` projects existing claims whose stored status is `unknown` or `conflicting`. Users can filter by owning company, state, and a search across existing dimension/value/company/claim/source IDs. Results retain authored record order; counts are matching records, not research quality scores.

Each result shows its company owner, claim ID, original claim value with a presentation label, stored classification and claim-specific evidence references. No company-wide source is substituted for an uncited unknown. Conflict records remain unresolved; selecting their citations reveals the original conflicting material. Expandable context uses the existing company watchout and explicitly marks its broader scope. No new research question, capability conclusion or reconciliation is generated.

A filtered empty state explains that zero matches do not establish complete research or resolved capabilities. Clear filters restores the existing gap set. A source-state guide distinguishes human review, source-backed observations, vendor assertions, editorial interpretation, unknowns and conflicts. Nothing is upgraded to human-verified.

## Responsive and interaction foundations

`src/intelligence-lab.css` uses the existing Fieldnote tokens, fonts and focus/motion conventions. No new dependencies, fonts or requests are added. Desktop pairs plot/list with DNA; tablet stacks these into readable sections. At widths up to 600px the spatial plot is removed from display and keyboard navigation; the full company list leads into the narrative. There is no horizontally scrolling competitor carousel. The existing comparison table keeps its intentionally scrollable narrow-screen region.

Selection feedback uses restrained color/border changes. No analytical text waits for an animation or fades out. Reduced-motion rules remain effective. Existing synchronous fixture data needs no invented loading stage; application loading, empty/error, simulation and project recovery states remain intact.

## Boundary

No changes to data records, evidence IDs/excerpts, analytical functions, ranking/scoring, models/validators, AI provider or limits, local API, exports/privacy controls, local drafts, dependencies, lockfile, deployment settings or existing functional tests. No Strategy Workspace, Report Builder, reading/presentation mode, new opportunity logic or Phase 6B.3 is implemented. See the functional preservation and performance reports for checks and practical limits.
