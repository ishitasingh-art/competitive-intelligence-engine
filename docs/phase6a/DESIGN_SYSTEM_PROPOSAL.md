# Design system proposal — Fieldnote

> Phase 6A · 10 December 2026 · Research and isolated concepts only. Review target: v1.0.0 / `9b3faa0`. No production redesign, dependencies, paid AI or deployment changes.

## Identity

Working direction name: **Fieldnote**, under the existing MarketLens AI product name. The brand idea is “an argument you can inspect.” It combines editorial authority with visible uncertainty and useful exploration. Do not rename the product or imply independent verification. Keep original MIT/upstream attribution in the app, reports and licence.

## Foundations

| Token group         | Proposed default                     | Role / guardrail                                                               |
| ------------------- | ------------------------------------ | ------------------------------------------------------------------------------ |
| Paper               | `#f4f1e9`                            | Quiet warm canvas; avoid a white card behind every paragraph                   |
| Ink                 | `#172723`                            | Body, headings and structural rules                                            |
| Accent              | `#a53623`                            | Selection, citation emphasis and editorial rules; not a universal error colour |
| Muted               | `#52645d`                            | Secondary context, never disabled-looking body evidence                        |
| Rule                | `#b3bcb3`                            | Layout separation; not sufficient alone for required interactive boundaries    |
| Context wash        | `#e5e7dc`                            | Research state/provenance strip                                                |
| Surface             | Light paper/white variant            | Forms, comparison cells and evidence when separation is needed                 |
| Presentation tokens | Midnight/ivory/citron from concept C | Optional presentation surface only, not a second unrelated app brand           |

Validate **actual foreground/background pairs** at 4.5:1 for ordinary text, 3:1 for qualifying large text and required non-text controls/focus. A decorative hairline need not carry interaction meaning. Hover, disabled, selected, unknown/conflicting states and colours inside native controls must each be tested. Prototype axe passes are not a universal contrast certification for these tokens.

## Typography and density

Use system Georgia for editorial headlines; Arial/Helvetica/system sans for body and controls; system monospace for source IDs and dates. No font service, CDN or font package. A later self-hosted editorial family is optional only after licence/assets/metrics review.

Proposed scale: editorial headline 40–72px, route heading 28–36px, section heading 24–32px, body 17–18px for reading and 15–16px in dense comparison, metadata minimum 12px. Body line height 1.5–1.7 and measure roughly 60–75 characters. Keep content width within 88rem with responsive margins. Large text is for the consequential finding, not every card. All caps are short metadata, not full paragraphs. Prototype chrome includes some smaller labels; raise these before production.

Use 4/8px spacing increments with 24/32/48/64px structural gaps. Square/lightly rounded utilities contrast with the current all-card treatment. Cards remain appropriate for bounded actions/forms, not every sentence. Long text wraps; no truncation of a source's important caveat. Comparison tables may scroll inside a labelled region; pages must not overflow horizontally.

## Information and trust grammar

Every insight unit has: record title → origin/type → scoped explanation → supporting references → limitation/unknown → validation/action if supplied. Keep the original text available; shorten by disclosure, not an unsupported paraphrase.

Trust labels use words plus icons/pattern/borders; colour is supplementary. Source-backed observation, vendor assertion, editorial/AI interpretation, strategic hypothesis, unknown and conflicting information remain distinct. A date describes retrieval, not validity. Use “confidence not supplied” or omit a confidence field rather than invent a value. Counted coverage is labelled as inventory coverage, not truth or confidence.

Provenance stays near the claim even in reading/presentation mode. A prominent story can be a hypothesis, and should look inspectable rather than verified.

## Reusable components (future implementation)

- **BriefingLead:** existing finding, editorial-selection label, source group and scoped implication/caveat.
- **NarrativeSection:** headline, short explanation, disclosure for detail; semantic headings retained.
- **CitationButton / SourceGroup:** accessible names include the source ID; grouped scope/search preserved.
- **EvidenceDock:** excerpt first, company/date/type/limitation, full HTTPS source and all explicit uses; desktop nonmodal/mobile modal with focus return.
- **CompanySelector / Landscape:** same selection state for map/list/detail, with existing coordinates and methodology.
- **ThemeStrip:** literal existing theme labels, equal visual weight unless new coding is approved.
- **HypothesisRow:** categorical confidence, rationale, assumption and validation; no score gauge.
- **ActionNarrative:** original priority, audience, action, experiment and proposed metric.
- **ResearchState:** actual step/status/error only; no fake crawls or verification animation.
- **ReadingFrame / PresentationFrame:** reversible display modes retaining citations, uncertainty, exit and original report export.

Native HTML and existing React/Lucide remain the baseline. Do not migrate to Tailwind, Next.js or a monolithic component kit to obtain a visual identity. If future complex dialog behavior exceeds native components, evaluate **one** headless primitive approach, not Radix plus React Aria plus shadcn plus ReUI together.

## Motion grammar

Selection: brief colour/border change. Evidence: a modest panel entrance or layout change that preserves text opacity. Chapter navigation: a restrained state transition with no auto-advance. Expansion: a disclosure with stable reading order. Loading: only an indeterminate local-loading state when work is real.

Suggested interaction duration range 120–200ms, documented as a design target rather than measured benefit. Respect `prefers-reduced-motion` with instant state changes and no smooth scroll, parallax, transforms or autoplay. Keep text opacity at 1—the earlier release fixed transient contrast problems caused by fading text. Prefer CSS initially; Motion is conditional, not required.

## Accessibility contract

Visible focus, 44px target-size goal, semantic controls/headings, named map selections, no hover-only content, equivalent nonvisual/list paths, 200% text zoom, 320px reflow, keyboard navigation and modal semantics. Nonmodal docks must not trap focus. Mobile modal panels must contain it and restore it. Verify screen-reader reading/announcement order manually. A reading mode is not a replacement for a properly accessible main view.
