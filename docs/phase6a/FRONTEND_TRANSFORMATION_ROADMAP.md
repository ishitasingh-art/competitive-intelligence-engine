# Frontend transformation roadmap

> Phase 6A · 10 December 2026 · Research and isolated concepts only. Review target: v1.0.0 / `9b3faa0`. No production redesign, dependencies, paid AI or deployment changes.

## Current phase: 6A — completed research, not a production redesign

Deliverables: route/state audit, licensed-source repository review, three isolated concepts, proposed system/architecture, data-support matrix, observable quality rubric and screenshot/QA baseline. No production files, dependencies, analytics, scoring, APIs or deployment settings are changed. The branch is `phase-6a-experience-research`; main/v1.0.0 remain the release baseline.

Do not proceed to 6B without owner approval. Repository/visual research is not a substitute for target-user testing.

## Gate 0 — choose the experience

Approve A/hybrid or another primary direction, resolve the missing Strategy Workspace/Report Builder branch assumption, agree on the first vertical slice and review typography/contrast at desktop and phone widths. The recommended slice is overview + evidence, because it improves discovery/traceability before adding complex visualizations.

Output: an approved screen/behavior brief and written list of preserved functionality. Do not treat “premium” as permission to hide research limitations or rewrite analytical claims.

## 6B.1 — tokens and briefing/evidence slice

1. Add scoped typography/colour/layout tokens around existing components; resolve the baseline’s incomplete ARIA grouping check with semantic controls and manual screen-reader review.
2. Put an existing finding first on overview with visible editorial/type/date context.
3. Preserve counts/coverage but move them into supporting context.
4. Rework source inspection into desktop dock/mobile dialog, retaining grouped scope/search, metadata and focus return.
5. Keep existing route names, exports, project switching and simulation controls.

Acceptance: lead finding available in the first viewport at 390px; task participants can explain it and open its source; no automated serious/critical a11y regression; keyboard task and source-return pass; existing tests stay intact. Functional/data parity must be established before broadening the slice.

## 6B.2 — purposeful comparison and messaging

Use the current four-company map, list selector and exact stored themes/headlines. Keep comparison table and gap filters. Add progressive disclosure of rationale without changing coordinates or interpreting missing evidence as absence. On phones prioritize company text/list over the map.

Acceptance: pointer/keyboard selection exposes identical company/source context; unknown/conflicting comparison states and all dimensions remain available; no label overlap at tested widths; map/list alternatives agree. No numerical theme/opportunity scores or new chart library unless separately justified.

## 6B.3 — opportunity and GTM narratives

Convert repetitive card stacks to hypothesis/action narratives, with every existing assumption/rationale/validation/experiment/proposed metric retained. Make editorial priority explicit. Add reading mode that preserves uncertainty and citations.

Acceptance: user can identify a validation step and distinguish proposed from achieved metrics; no information disappears from reports; all filters/exports still work. Do not add experiment tracking, scoring or strategy-board persistence as visual work.

## 6C candidate — presentation and source trace (separate approval if needed)

A user-controlled presentation of existing curated records, print/readability improvements, and a read-only citation index are plausible. Start with a structured trace list; assess a graph only if testing shows the list cannot answer the task. A real Report Builder/editor, semantic strategy graph or cross-workspace synthesis requires explicit product/data requirements and separate authorization.

## Research validation plan

Recruit a small formative group (suggested: five PMMs/CI or sales-enablement practitioners), using public/labelled synthetic evidence only. Counterbalance baseline and shortlisted concept for the same tasks. Capture task completion, wrong interpretations, time to source, navigation errors, confidence language and comments. Small-sample results diagnose issues; they do not establish statistical superiority or product-market fit.

Run a stakeholder presentation exercise separately. Do not optimize solely for time-on-page: rereading caused by confusion is not engagement.

## Engineering/release checks for future implementation

Keep the existing unit/browser suites and extend only meaningful new behavior. Run lint/types, fixtures, tests, ordinary build, final Pages build, artifact verifier and Pages acceptance. Builds must be sequential. Check keyboard/zoom/reduced motion, unknown/conflict/synthetic origins, malformed imports, storage failures and offline/retry states. Use mocked provider traffic only. Compare bundle sizes against the baseline, profile the built app under a fixed device/network profile and test the actual subdirectory URL.

Publish only an approved implementation branch after owner review. This phase does not authorize merging, redeploying, activating paid services, exposing a backend or purchasing assets.

## Effort/risk and unresolved decisions

Briefing/evidence is a small-to-medium presentation/interaction slice; comparison and mode work are medium; a fully editable strategy/report system is a new feature project. These are relative effort assessments, not delivery promises or validated estimates.

Open questions: target-user evidence for preferred direction; font selection; lead-curation policy; mobile evidence/selection behavior at 200% zoom; whether presentation is a first-release requirement; whether a later branch contains missing capabilities; and whether future semantic links will be stored/verified. Resolve through the gate rather than quietly inventing data.
