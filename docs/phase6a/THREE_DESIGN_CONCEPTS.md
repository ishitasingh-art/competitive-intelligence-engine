# Three distinct design concepts

> Phase 6A · 10 December 2026 · Research and isolated concepts only. Review target: v1.0.0 / `9b3faa0`. No production redesign, dependencies, paid AI or deployment changes.

## A · Editorial Intelligence — “Read the market”

[Desktop concept](prototypes/editorial-desktop.png) · [Mobile](prototypes/editorial-mobile.png) · [Evidence dock](prototypes/editorial-evidence-desktop.png) · [Interactive HTML](prototypes/editorial.html)

![Editorial concept](prototypes/editorial-desktop.png)

**Identity:** a research publication rather than a dashboard. Warm paper, forest ink, vermilion rules and emphatic serif headlines. Prototype colours: `#f4f1e9`, `#172723`, `#a53623`. Georgia conveys the editorial role; Arial carries controls and body copy. System fonts avoid network/font licensing dependencies; final font selection remains open.

**Architecture:** compact masthead/context, one primary existing finding, a narrower research-context rail, then varied company narratives and opportunity field notes. Structural rules and type scale replace repetitive rounded cards. The lead is the first existing overview insight, explicitly editor-selected—not the result of a new importance score.

**Interaction:** citation dock, expandable assumptions/validation, and a distraction-reduced reading mode. Discovery comes from seeing a stronger question and checking its supporting passage. The first finding is visible within the initial phone viewport in the tested prototype.

**Visualization:** show only meaningful counts as counts. Keep the full comparison table for inspection; use a light relationship/landscape module only when useful. Do not turn a qualitative hypothesis into a dashboard gauge.

**Advantages:** strongest fit for PMM comprehension and recruiter/stakeholder reading; low implementation/dependency cost; immediately foregrounds existing analytical content. **Disadvantages:** risks becoming a static article if selection/evidence journeys remain secondary; long caveats still need thoughtful disclosure.

**Feasibility/accessibility:** CSS Grid, semantic headings/details and native dialog; achievable incrementally in React/Vite. Native table and existing form/keyboard behavior remain. Large headline wrapping, 200% text zoom and long translated company names need checks.

**Risks:** style can make hypotheses appear like authoritative published facts. Keep interpretation labels adjacent to the headline and citation caveats available. Do not replace analytical text with new “punchier” unsupported claims.

## B · Interactive Intelligence Lab — “Question the map”

[Desktop concept](prototypes/lab-desktop.png) · [Mobile](prototypes/lab-mobile.png) · [Evidence dock](prototypes/lab-evidence-desktop.png) · [Interactive HTML](prototypes/lab.html)

![Lab concept](prototypes/lab-desktop.png)

**Identity:** a daylight research workbench. Ice-white ground, deep petrol text, teal selection and a restrained amber focus marker. Prototype colours: `#f5f8f8`, `#092a31`, `#006777`. Strong sans typography and monospace metadata distinguish selection and provenance.

**Architecture:** two complementary working regions: the existing landscape and a selected-company Messaging DNA inspector. Evidence gaps and hypotheses follow. This is exploration-first, not a row of independent stat cards.

**Interaction:** select a company by map button or equivalent list; its headline, themes, audience and unresolved question update. Gap filtering exposes actual unknown/conflicting claims. Citations open a contextual inspector. No dragging, zoom spectacle or automatic theme generation is necessary.

**Visualization:** reuse the four existing subjective coordinates exactly. Theme strips are equal textual labels, not weighted bars. Confidence remains a word with rationale. The prototype's unfiltered claim list is deliberately thorough and long; a real workbench should constrain it with accessible dimension selection after testing.

**Advantages:** rewards purposeful exploration; makes existing evidence/qualitative structure more discoverable; suitable for analysts and repeat research work. **Disadvantages:** greater cognitive load on first visit; charts can overstate precision; a map-first phone layout delays the selected narrative.

**Feasibility/accessibility:** four positioned HTML buttons or a small SVG with an equivalent list; no chart library required. Responsive disclosure must put text/list first on mobile. Arrow navigation may supplement normal Tab, never replace it without a labelled widget contract. All details need a no-hover path.

**Risks:** pan/zoom and visual density could overshadow the argument. The data cannot support semantic messaging distances or an opportunity scoring chart. Restrict the initial lab to actual existing fields.

## C · Cinematic Intelligence Workspace — “Present the insight”

[Desktop concept](prototypes/cinematic-desktop.png) · [Mobile](prototypes/cinematic-mobile.png) · [Evidence dock](prototypes/cinematic-evidence-desktop.png) · [Interactive HTML](prototypes/cinematic.html)

![Cinematic concept](prototypes/cinematic-desktop.png)

**Identity:** a research room with high contrast and controlled pacing. Midnight ink, ivory type and citron navigation. Prototype colours: `#101b20`, `#eef0dd`, `#dfef7b`. Oversized sans headlines, a chapter rail and long horizontal rules create the distinction; no stock video, glass or gradient effects.

**Architecture:** one existing finding at a time; a six-chapter rail drawn from two observations, the narrative and three opportunities; compact vendor narratives below. Chapter numbers indicate navigation order, not research progress or rankings.

**Interaction:** Previous/Next and direct chapter selection; citations remain usable during a stakeholder conversation; reading mode quiets navigation. No autoplay. A future subtle transition can communicate a chapter change; the current concept works without animated spectacle and suppresses transitions for reduced motion.

**Visualization:** sources/chapters provide structure. No fake market graph, glowing probability ring or arbitrary confidence score. A presentation view may include an existing table excerpt only with its caveats and source context.

**Advantages:** memorable, focused and useful for a presentation conversation; makes a consequential finding the screen's subject. **Disadvantages:** less efficient for side-by-side analysis; dark mode is a user preference, not an accessibility improvement by itself; long source excerpts can interrupt presentation pacing.

**Feasibility/accessibility:** CSS and a small view-state controller; moderate complexity, no animation runtime required. Retain text zoom, contrast, focus indicators, visible exit and user-controlled pace. Do not hijack page scroll or native browser keys.

**Risks:** strongest risk of perceived certainty/theatre. The caveat must remain on each chapter and in exports. Do not use high production value as evidence of research quality.

## Recommendation: A as the default, B for exploration, C as an optional mode

Adopt **Editorial Intelligence** as the coherent main identity: it directly addresses the observed buried-finding and reading problems. Borrow B's company selection and contextual source inspection inside dedicated comparison/exploration surfaces. Reserve C's user-controlled chapter treatment for presentation, not a third permanent theme or a mandatory animation layer.

Share one token system, provenance language, citation component, selection model and keyboard behavior. This is not a mash-up of three palettes or three UI frameworks. The prototype skins isolate alternatives for review; the recommended production system has one main visual language.

No concept has been proven superior by target users. The automated checks establish rendering/interaction properties, not delight, comprehension, preference or business usefulness. Use the [task-based rubric](EXPERIENCE_QUALITY_RUBRIC.md) before approving broad implementation.

## Decisions for approval

Choose A/hybrid or another primary direction; confirm whether another branch actually contains the Strategy Workspace/Report Builder; choose the first vertical slice (recommended: overview + evidence); agree on system fonts versus a later licensed self-hosted font; and decide whether presentation belongs in the first release or a later iteration. Phase 6B remains unapproved.
