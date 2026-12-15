# Experience architecture — reversible presentation layer

> Phase 6A · 10 December 2026 · Research and isolated concepts only. Review target: v1.0.0 / `9b3faa0`. No production redesign, dependencies, paid AI or deployment changes.

## Architecture decision

Retain React, TypeScript, Vite, plain CSS, Zod, local fixtures/simulation, hash routes and the existing no-network Pages build. Phase 6B should add a read-only experience layer around working modules, not a new analytical service or framework migration. The current isolated HTML concepts are disposable design artifacts; they are not production components or replacements for current functionality.

```text
Existing validated sources
  Project (demo / public-source)     AnalysisResult + request (workspace)
           |                                   |
    origin-aware read-only selectors / separate adapters
           |                                   |
  briefing / compare / act             existing evidence-result workflow
           +---------- shared presentation components ----------+
                 citation controls / evidence inspector
                 reading frame / optional presentation frame
                           |
          existing exports and privacy/trust controls retained
```

No backend, database, scraping, external design service or live model is introduced. Keep all approved scope/cost constraints, static artifact verification and Pages no-network client substitution.

## Navigation and routes

| Existing URL        | Proposed experience emphasis        | Preservation requirement                                                                             |
| ------------------- | ----------------------------------- | ---------------------------------------------------------------------------------------------------- |
| `#/overview`        | Intelligence Briefing               | Keep deep link, project selection and existing overview access                                       |
| `#/benchmarking`    | Comparison workbench                | Preserve all columns, groups, gap filtering, unknowns and horizontal table access                    |
| `#/positioning`     | Narrative landscape + Messaging DNA | Preserve exact supplied coordinates, methodology, source buttons and all company text                |
| `#/opportunities`   | Opportunity field notes             | Keep every hypothesis, confidence/rationale, assumption and validation                               |
| `#/battlecards`     | Sales conversation view             | Keep selector, all wins/losses/objections/discovery and conditional caveats                          |
| `#/recommendations` | Proposed GTM action narratives      | Preserve priority, effort, audience, experiment and proposed metric                                  |
| `#/ai-workspace`    | Guided local evidence workflow      | Keep input/import limits, validation, simulator, seven result sections, drafts, recovery and exports |

Compact navigation can group these into Briefing / Explore / Act without removing the seven destinations. Preserve accessible route names and meaningful heading structure; the lead finding can be a visibly large subheading. Do not hide labels just to satisfy tests. Back/forward, hash entry, refresh, unknown-route recovery and focus-to-main continue to work.

A Strategy Workspace and Report Builder are not present on the reviewed branch. Neither becomes a new route or editable feature simply because a design diagram names it. A read-only citation trace/presentation is an optional view; richer composition requires separate requirements and approval.

## State and read models

Use local React state for selected record/source/company, disclosure, evidence scope and reading/presentation mode. Keep project ID and origin attached to every selection. Reset source/presentation state on project change to avoid stale references. Preserve the existing draft persistence behavior; do not write new research data, transform old drafts or silently migrate formats during a visual pass.

A source-use index may be derived deterministically from every record's explicit `evidenceIds`, including overview/narrative/battlecards omitted from the current viewer. Expose relation type `cites`. Do not create logical finding→opportunity or opportunity→recommendation edges from overlapping IDs. Preserve source ownership validation.

Keep adapters separate: `Project` is curated; `AnalysisResult` is simulated/AI output with its own origin, fields and trust restrictions. Do not coerce untrusted workspace material into a source-reviewed Project or label fixed-rule output as real AI. A presentation view should initially support the curated case only unless workspace trust/export parity is separately verified.

## Evidence panel contract

- Desktop: labelled complementary nonmodal dock, predictable opening focus, content remains reachable, Close/Escape returns to origin.
- Mobile: full-screen native dialog with proper focus/inert background and the same record details.
- Preserve grouped citations, search scope, selected record, selectable exact excerpt, company, URL, dates, limitations and verification status.
- Excerpt/attribution/type appear before secondary metadata, without discarding it.
- All long URLs/text wrap and scroll in a labelled region. No hover-only controls or drag-only dismissal.
- Project/route transitions and responsive changes cannot leave inaccessible focus behind; treat these as explicit Phase 6B acceptance scenarios.

## Component migration

Start with scoped styles/tokens around the overview and evidence viewer. Reuse validated data and UI behavior. Extract typography/layout components only when repeated. Avoid rewriting the 3,239-line shared stylesheet in one pass. No full component-system replacement, Tailwind conversion, state library or animation stack is needed.

Use native CSS/Grid/buttons/details/dialog and existing Lucide. If a later complex widget truly needs more behavior, evaluate one headless primitive solution (Radix or React Aria) against actual tests and bundle delta. Use Motion only if CSS cannot clearly implement an approved state relationship; code-split optional graph/chart work.

## Preservation gates

Before merging any future redesign, compare fixture hashes/analytical outputs and exported report content; retain unknown/conflict and origin labels; preserve input schemas, validators, IDs, exact quotes, privacy warnings, draft restoration/deletion/import/export and the disabled live boundary. Keep all existing tests and extend meaningful new interactions. No scoring/ranking changes are part of an experience PR.

An isolated concept is not proof of functional parity. The production app must remain usable throughout incremental implementation, and reverting presentation changes must require no data migration.
