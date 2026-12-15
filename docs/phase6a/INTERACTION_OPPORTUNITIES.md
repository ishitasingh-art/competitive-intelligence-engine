# Interaction opportunities and data support

> Phase 6A · 10 December 2026 · Research and isolated concepts only. Review target: v1.0.0 / `9b3faa0`. No production redesign, dependencies, paid AI or deployment changes.

## Feasibility legend

**Supported** means fields/explicit references already exist, not that a finding is independently verified. **Derived view** means deterministic display/indexing of existing information. **Needs scope/data** means a product/model decision is required; it is not authorized implementation in this phase.

| Experience                        | Existing support                                                                                                | Honest interaction                                                                            | Boundary / decision                                                                                                                               |
| --------------------------------- | --------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| Intelligence Briefing             | `summary`, `overviewInsights`, `summaryEvidenceIds`, `researchLimitations`                                      | Lead with an existing observation; reveal sources and the next validation question            | No importance score exists. Label editorial selection; preserve source order until curation is approved                                           |
| Insight Spotlight                 | Existing titles/body and `evidenceIds`; confidence only on opportunities/analysis items                         | Headline, type, rationale and citation buttons; confidence only when supplied                 | Do not attach an opportunity confidence rating to an overview insight                                                                             |
| Interactive Competitive Landscape | Four `competitors[].positioning` coordinates plus methodology/rationale                                         | Keyboard-select a company; reveal headline/themes/sources; list fallback                      | Coordinates are subjective and must remain unchanged; no market-size bubbles, winner quadrants or optimization                                    |
| Messaging DNA                     | `headline`, `audience`, `themes`, `strength`, `watchout`, evidence IDs                                          | Display literal stored themes and cited narrative side by side                                | No theme weights, frequency, sentiment, semantic similarity or differentiation scores. Theme normalization needs a separate coding rubric         |
| Evidence Explorer                 | Exact excerpts, company, date, type, notes, URLs and references                                                 | Desktop nonmodal dock; mobile modal; search and return to the referring finding               | Keep focus restoration and provenance. Do not send evidence to an external design/embedding service                                               |
| Opportunity Radar                 | Title, segment, categorical Low/Moderate confidence, rationale, assumption, validation, impact text             | Categorical opportunity field notes with filters and expansion                                | A numerical radar/scatter chart is **unsupported**. Impact text is not a numeric score; no distance-to-market or confidence percentages           |
| Strategy Canvas                   | Explicit evidence references on findings/opportunities/recommendations; recommendation action/experiment/metric | Read-only citation graph or structured trace list, with typed “cites” edges                   | No existing strategy board or explicit finding→opportunity→recommendation links. Shared source is not “causes,” “proves” or “recommended because” |
| Presentation Mode                 | Curated narrative, findings, source register, caveats and proposed actions                                      | User-controlled chapters with accessible citation/caveat access; print-friendly summary       | No auto-generated new claims, autoplay or exclusion of critical uncertainty. No completed Report Builder exists                                   |
| Reading Mode                      | All existing text/source metadata                                                                               | Readable measure, quieter chrome, same citations and trust labels; exit control               | Do not hide unknowns, warnings or the ability to inspect evidence                                                                                 |
| Research Journey                  | AI workspace input/evidence/result steps, actual validation/loading states                                      | Completed input, evidence added, local simulation completed; honest cancellation/error states | No live crawl pipeline, research completion percentage or elapsed processing precision exists                                                     |

## Interaction specifications

### Open and return from evidence

From a citation, retain originating record ID, project/origin and active element. Desktop: a labelled nonmodal complementary panel stays open while the finding remains available. Its close control is focused on open; Tab may return to the page. Mobile: a native dialog handles modal focus/inert background. Escape/Close returns to the original trigger. Changing projects closes/reset the evidence state; no cross-project source leaks. More citations update the panel without losing the finding. Metadata/excerpt remain selectable and original HTTPS links open only on deliberate user action.

The prototypes exercise one selected source at a time; grouped source navigation, URL state restoration and responsive mode changes while a panel is open require Phase 6B work. The production viewer already supports grouped scope/search and must retain it.

### Landscape and messaging

Pointer and keyboard select the same company ID. Selection updates headline, audience, existing themes, question-to-resolve and citations; it does not move points, recalculate coordinates or generate a new analysis. A normal button list provides an equivalent path. On narrow screens the list and detail precede a supplementary map. No dragging is needed to perform the task.

### From research to action

A record can expose its own assumption/validation/experiment fields. A source can expose all records that explicitly cite it. Until the model has approved semantic edges, the interface must not fabricate a chain between an opportunity and a recommendation simply because they share a source. Show separate labelled sections or “shares cited source,” never a “therefore” arrow.

### Research feedback

Use actual states: awaiting product input → evidence input → local simulation running → simulated result. Show supplied-record counts as counts. “Reviewed,” “verified” and “live researched” require real provenance; completing a form is none of those. Never animate source scanning or a fake progress score.

## Priority and interaction cost

Start with briefing, citation dock, expandable narratives and keyboard-selectable existing landscape. Those expose current value without schema or dependency changes. Reading mode is a small reversible display mode. Presentation chapters and a read-only citation canvas follow only when user tests show the supporting content is understandable. An editable strategy board, report composition, experiment tracking, semantic theme classification and numerical opportunity ranking remain separate scope—not hidden redesign tasks.

## Prototype coverage

[A](prototypes/editorial.html): briefing, citations, hypotheses and reading mode. [B](prototypes/lab.html): existing map coordinates, company selection, literal editorial themes, gap filtering and evidence. [C](prototypes/cinematic.html): existing narratives as user-controlled chapters with citations/validation. None replaces the seven working production routes.
