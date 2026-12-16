# Cinematic Intelligence Presentation — implementation review

Phase 6C builds an optional view from accepted Phase 6B.4 commit `0ae761d`, on `phase-6c-cinematic-presentation`. It is not a deployment or a new analytical engine.

## Experience direction

The Phase 6A Cinematic Intelligence concept becomes an optional research briefing, connected to Fieldnote through warm paper, forest ink, Georgia editorial typography and restrained rules. Night chapters use ivory, a citron navigation accent and muted clay labels. Daylight chapters give the map, opportunity assumptions and proposed experiments room to read.

The story is user-paced. There is no autoplay, scroll hijacking, mandatory animation, decorative chart or calculated opportunity rank. Chapter numbers indicate narrative order only. The six structures differ deliberately: a lead and context rail; a map and company profile; Messaging DNA beside a separate baseline narrative; an opportunity and its uncertainty notes; an action beside a learning-loop panel; and research boundaries beside original next steps.

## Six chapters and their data contracts

| Chapter                            | Existing records and components                                                                                  | Restraint                                                                                                                                                        |
| ---------------------------------- | ---------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Intelligence Briefing              | First `briefingFindings(project)` entry; original project context, date and summary references                   | Authored first finding, not a new ranking. Missing summary references stay missing. No new confidence classification.                                            |
| Competitive Landscape              | Existing `CompetitiveLandscape`; original company profiles, coordinates and methodology                          | Subjective placement stays subjective. Native list provides the same selection on phones. No quantitative strength inference.                                    |
| Messaging Intelligence             | Existing `MessagingDNA`; selected company; original baseline narrative when stored                               | Themes retain equal emphasis. Baseline strategy is explicitly separate from selected competitor. A missing structured narrative is labelled, not reconstructed.  |
| Strategic Opportunities            | Selected original opportunity in authored order; existing `CitedResearch`                                        | Retains confidence word/rationale, assumption, segment, hypothesised impact and validation. No numeric confidence or inferred demand.                            |
| GTM Recommendations                | Selected original recommendation; original priority, rationale, action, audience, experiment and proposed metric | Missing audiences remain missing; no confidence/impact estimate supplied. Adjacent chapters do not establish causality.                                          |
| Research Boundaries and Next Steps | Original limitations; `researchGaps`; original opportunity validations and recommendation experiments/metrics    | Unknown and conflicting states remain unresolved. Empty citations show “No supporting evidence.” Next steps repeat stored requirements, not new recommendations. |

Every relevant record keeps its original citation group. The reused Evidence Explorer shows unchanged excerpts, ownership, dates, verification caveats and safe external-link behavior. Synthetic identifiers remain non-links.

## Interaction and restoration

Enter with **Present intelligence** from an existing curated workspace. AI Workspace and empty research do not create presentations from invented replacement data. The entry action occupies a full phone row so it remains reachable.

Previous/Next, six direct chapter buttons, a compact native chapter selector and an end-of-chapter continuation control provide user-controlled pacing. Tab and Enter work normally. Arrow keys, Home and End apply only within the direct chapter navigation; native form controls and document scrolling keep their browser behavior. Escape dismisses an open source inspector before it can exit the presentation.

Presentation project changes affect this view only. They reset the chapter, company and source scope rather than carrying evidence across projects. The original workspace project stays mounted and unchanged. Exit restores its route, company/story/disclosure state, scroll position, explicit entry-button focus and unsaved AI inputs.

An already-open workspace explorer is suspended while presenting: its native dialog closes and its Escape/body-lock effects pause, but its scope, query and selected evidence remain mounted. On exit it resumes. This avoids hidden background dialogs handling the presentation’s Escape key.

## Engineering choices

- React lazy import loads Presentation Mode and its CSS on demand. Existing workspace modules and drafts keep their lifecycle.
- Small local React state tracks chapter, project and selected records. No storage, service or dependency is added. A small local error boundary protects the mounted workspace if the optional chunk is unavailable.
- Shared landscape/DNA components accept an optional ID prefix; workspace defaults are unchanged. Hidden workspace instances and visible presentation instances cannot collide on IDs or ARIA references.
- Source inspection reuses `EvidenceViewer`; its optional suspension flag defaults to false for normal workspace behavior.
- New presentation CSS is scoped. The only shared style adjustment accommodates the third workspace action on phones.
- No analytical helpers, fixtures, schemas, source text, priorities, trust classifications or provider/export logic are changed.

## Print and sharing evaluation

A multi-chapter printed handout would need separate rendering and pagination decisions. Browser printing of a single visible chapter would omit the other chapters and should not be represented as a complete report. No new print button, print stylesheet, slide editor, Report Builder, public link, account or cloud storage is introduced. Existing full Markdown/JSON/draft exports remain the supported export paths, with their original content and privacy safeguards.
