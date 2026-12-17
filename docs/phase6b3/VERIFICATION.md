# Functional preservation and verification

Baseline: **`b9a5cf4d7447061f9f055ec3a876091d8c484229`**. Implementation is isolated on `phase-6b3-strategic-storytelling`. No real OpenAI/provider call, credential, billing/limit change, backend startup or deployment is used for verification.

## Checks

| Check                                    | Result                                                                                                                                    |
| ---------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| `npm run check`                          | Pass: ESLint with zero warnings, TypeScript, 167 unit tests across 10 files, ordinary production build                                    |
| `npm run format:check`                   | Pass for the existing configured source/document paths                                                                                    |
| Review-tool/document formatting and lint | Pass: explicit Prettier and ESLint checks on the review tools/documents                                                                   |
| `npm run eval:validate`                  | Pass: all 3 offline fixtures                                                                                                              |
| `npm run eval:prepare`                   | Pass: ignored offline request/draft preparation, no provider call                                                                         |
| `npm run build:pages`                    | Pass: build plus six-file static allowlist/project-prefix/API-marker verifier                                                             |
| Focused initial browser suite            | Pass: initial 16 cases; final coverage adds two 320px cases in the complete 126-case run                                                  |
| Complete local browser suite             | Pass: 126 desktop/mobile cases (8.2 minutes), including all 108 existing cases and 18 new cases                                           |
| Existing production Pages suite          | Pass: 10 desktop/mobile cases against `/competitive-intelligence-engine/`                                                                 |
| Expanded normal/reading/source audit     | 48 scans: zero violations, overflow, runtime errors or external requests; incomplete contrast findings retained for manual overlap review |

The existing Zod/Rollup pure-annotation build warnings remain. No dependency update or unsupported workaround is introduced. The static marker scan and bounded credential-pattern review are not exhaustive security certification.

## New interaction coverage

Nine cases run in each existing desktop/mobile browser project:

1. Every opportunity: exact title/segment/description/impact, confidence/rationale, assumption disclosure and original validation requirement.
2. Confidence filter and open source dock: source group follows the selected story, exact original excerpts, metadata and single-source navigation.
3. Every GTM recommendation in both projects: original priorities/effort, explicit absent audience, proposed action and verbatim experiment/metric disclosure.
4. Reading entry/exit by keyboard, selected record/disclosure preservation, project/date/trust visibility, select Escape handling and source-dialog Escape precedence.
5. Project/route reading reset with original unknown/conflicting research and OL-04 contradiction unchanged.
6. Real touch emulation: phone reading, native selection, Next focus/scroll behavior, assumption visibility, modal source dismissal and no overflow.
7. Configured axe rules in normal/reading mode with expanded source and experiment details.
8. Complete exported Markdown identical before/after story selection/reading and equal to the original report generator, including unresolved claims and all GTM content.
9. Both strategy routes at 320px: long pagination labels wrap, no normal/reading-mode overflow, and keyboard Next focuses the headline below the sticky toolbar.

Five unit cases cover explicit ordered source resolution, no company/source substitution, no added causal relationships, missing audience preservation and unchanged original objects/data. The 162 pre-existing unit tests, 108 local browser cases and 10 Pages cases remain unchanged.

## Scope and data review

Changed production files are limited to the two modules, shared presentation components/helper, new scoped CSS and its import, and wrapping the two routes with the local reading frame/citation callbacks. No new route, saved record, schema, metric, priority, provider mode or external request is added.

No edits to:

- Original research fixtures, dates, coordinates, evidence IDs, excerpts or company attribution.
- Models, validators, analytical calculations or existing citation index/evidence dock.
- Confidence classifications, original editorial priorities/effort or proposed experiment targets.
- Existing export/privacy logic, local drafts, AI/provider settings, local API/ledger or limits.
- Dependency manifests, lockfile, deployment configuration/workflow, licence or upstream attribution.
- Pre-existing functional tests and earlier-phase review documents.

The new source-context helper returns original explicitly cited objects only. Optional recommendation audiences remain absent when absent in the record. Missing confidence/assumption/impact values are labelled rather than synthesized. Opportunity validation is retained without inventing a separate action; shared citations establish no causal chain.

The full export test verifies that choosing one visible story does not narrow exported project content. Earlier routes, Landscape/DNA, Gap Explorer, battlecards, local simulation and draft/provider safeguards remain covered by the unchanged suites.

## Human validation boundary

Scripted Chromium interaction and configured axe rules are automated evidence. Developer screenshot review is separate from a product-marketer usability study. Manual screen-reader behavior, browser compatibility, zoom/high contrast and physical touch remain to validate. No strategic correctness, business result, usability score or task-time benefit is inferred from these passes. See [known limits](LIMITATIONS.md), [visual review](VISUAL_REVIEW.md) and [paired performance measurements](PERFORMANCE.md).

Ignored logs/traces stay in `work/phase6b3` and `test-results/`. Committed captures/measurements contain only existing public or labelled synthetic content. No private draft, key, usage ledger or evaluation candidate is committed. Main and prior development branches remain unchanged; this feature push is outside the existing deployment triggers.

## Contrast and overlap review

The [expanded-state audit](accessibility.json) includes all incomplete findings and their axe explanations. They concern overlapping elements while the sticky reading toolbar is present; no contrast rule is disabled or excluded. A zero-violation result is not complete conformance. Manual review should check scroll positions, zoom and sticky-toolbar overlap in an assistive-technology/browser session. Previous/Next uses a scroll margin so its focused headline is below that toolbar, covered by the 320px regression case.

The specified Fieldnote colors were also checked directly: ink on surface 14.90:1 and muted text on surface 6.03:1. These calculated color-pair ratios do not resolve every pixel-overlap state or replace manual review.

[Preservation/bounded credential check](scope-checks.json) confirms all 17 pre-existing test files and protected paths remain unchanged. No assertion was disabled or weakened. The completed final run includes the corrected 320px pagination and its dedicated regression test.
