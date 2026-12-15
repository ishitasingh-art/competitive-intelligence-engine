# Phase 6B.3 — Strategic storytelling implementation

Branch `phase-6b3-strategic-storytelling` derives directly from approved Phase 6B.2 commit `b9a5cf4`. This slice changes the presentation of the existing Opportunities and Recommendations routes. It adds no analytical model, new strategic record, external service, dedicated workspace or deployment.

## Opportunity Stories

The previous repeated panels become a selectable editorial story. Desktop has a compact story rail and a larger narrative; tablet/phone and reading mode use a native company-independent story picker. Existing confidence filtering is retained. Selection follows original record order; navigation positions are not opportunity rankings.

The selected opportunity shows its exact title, segment, confidence, confidence rationale, description, impact wording, assumption, evidence IDs and validation requirement. Confidence and its rationale remain visible outside disclosures. The assumption starts expanded; users can collapse/reopen it. Changing the story resets its supporting disclosures; toggling reading mode preserves them.

The narrative follows the stored information:

1. **Observation:** inspect the explicitly cited source material, labelled as vendor material or synthetic, rather than presenting an interpretation as a verified fact.
2. **Interpretation:** the original description and potential-impact label.
3. **Uncertainty:** the original confidence rationale and assumption, with an explicit unproven-demand warning.
4. **Validation:** the original validation step.

There is no separately stored opportunity action. The UI states that limitation and does not manufacture a Proposed Action stage or connect an unrelated recommendation to fill it.

## GTM Action Studio

Original recommendation categories, source order, priorities and effort estimates remain. Selecting a summary opens its existing recommendation in the same view, without routing or page reload. It shows the original rationale, proposed action, optional audience, evidence, experiment and proposed success metric.

Here all five narrative stages are useful: cited research → editorial rationale → uncertainty/absent impact → original proposed action → proposed experiment/metric. Experiment details start collapsed behind a clear native disclosure. The proposed metric is displayed verbatim and labelled as a test target, never an achieved outcome. Priority and effort retain their original editorial meaning; no new score or priority definition is inferred.

The curated recommendation model has no individual confidence, assumption or impact-estimate fields. The UI explicitly marks these missing values. Synthetic recommendations also lack individual audiences: these remain “Not specified for this recommendation.” It does not copy the baseline company audience, convert a metric into an impact prediction, or infer causality from shared citations.

## Shared storytelling components

`src/components/strategy/StrategicNarrative.tsx` supplies narrative sections, cited research context and research boundaries. `CitedResearch` lists only the selected record’s cited sources with their original company ownership, titles, dates, status and notes; each can open the existing Evidence Explorer. The full citation group and IDs stay accessible without expanding metadata. Source excerpts and safe original links remain in the unchanged Evidence Explorer.

`strategy-context.ts` is a read-only presentation helper: it resolves explicitly requested evidence IDs in order and returns original source objects. It does not infer relationships from topic, company or shared citations. The optional-audience helper returns null for absent/blank audience text, preserving the unknown rather than generating a replacement.

`StoryNavigation.tsx` provides equivalent desktop buttons/native selects plus Previous/Next controls. Pressed states identify the selected summary. Previous/Next moves focus to the persistent story headline after the update and scrolls it clear of the sticky toolbar. The headline announces changes politely. Filters, project switches and route changes do not add persisted state.

An already-open desktop evidence dock follows story/filter selection using the record’s exact evidence IDs. A closed dock stays closed. Existing search/group semantics, quotations, verification states and source ownership are preserved.

## Optional reading mode

`ReadingFrame.tsx` owns local reading state for these two routes only. It keeps the same child components mounted so story selection and expanded details survive entry/exit. It does not save preferences or alter drafts. Project and route keys reset it naturally.

Scoped CSS `:has()` selectors remove the surrounding sidebar and compact selection to a native picker; they do not mutate the global document or analytical state. The project selector, research banner, snapshot date, coverage context, source/export actions, confidence/uncertainty, limitations and upstream footer remain. Text uses comfortable widths and system/Georgia fonts. The sticky toolbar offers entry/exit at any reading position.

Escape exits reading mode and restores the toggle focus. Open dialogs take precedence; the first Escape dismisses source inspection, and a later Escape can exit reading mode. Native selects/default-prevented events are respected. There is no autoplay, timer-driven narrative, artificial research progress, fullscreen presentation or text opacity gate.

## Responsive and visual decisions

Fieldnote paper/ink/rust tokens, serif strategic headlines, ruled chapter divisions and a contrasting validation section replace repeated rounded panels. State feedback uses existing restrained color/border transitions and respects reduced motion. No library, font request or dependency is added.

On phones, a native picker and Previous/Next avoid scrolling a long row of summaries. Duplicate decorative introduction headings and generic page subtitles are omitted so the selected strategic headline arrives earlier; research warnings, dates and confidence explanations remain. The existing top-level trust banner still takes space: complete provenance access is preserved rather than promising a short page.

## Preservation boundary

No research record, source ID/excerpt, confidence, priority, schema, validator, calculation, export, local draft/privacy mechanism, provider configuration/limit, deployment workflow, dependency manifest, licence or pre-existing test is changed. The earlier Briefing, Landscape, Messaging DNA, Gap Explorer, battlecards and simulator remain. Main and the public deployment are not updated. See verification, visual review, performance and known-limit documents for the review evidence.
