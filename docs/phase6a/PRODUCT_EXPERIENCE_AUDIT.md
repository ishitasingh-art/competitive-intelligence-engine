# Product experience audit

> Phase 6A · 10 December 2026 · Research and isolated concepts only. Review target: v1.0.0 / `9b3faa0`. No production redesign, dependencies, paid AI or deployment changes.

## Finding

The evidence discipline is stronger than the information hierarchy. MarketLens is functional and readable, but gives source counts, coverage and repeated trust containers more visual weight than a consequential finding. The opportunity is to make an argument explorable, not to replace the analytical engine with decorative dashboards.

This is an expert inspection, source review and scripted local observation—not target-user research or an AI-generated quality score. There are no recruited participants or measured business outcomes.

## Actual product boundary

The repository has seven routes: six curated intelligence modules plus an AI Research Workspace. It does **not** contain a dedicated Strategy Workspace, editable Strategy Canvas, Report Builder or tracked experiment system. Recommendations contain proposed experiment/metric strings; exports are existing Markdown/JSON downloads. The live adapter remains disabled/not live-validated. The reviewed branch has no newly discovered scoring/ranking engine: `completeness()` counts supported fields; P1/P2 priorities and positioning are editorial data. Nothing in Phase 6A changes those rules.

The two curated projects use `Project`; generated/simulated workspace output uses a distinct `AnalysisResult` with seven categories. They must not be treated as interchangeable datasets in a redesign. Source: [App](../../src/App.tsx), [curated schema](../../src/lib/models.ts), [analysis output](../../src/lib/ai/output.ts), [exports/coverage](../../src/lib/analysis.ts).

## Route-by-route inspection

| Route               | What works                                                     | Experience problem / evidence                                                                                         | Design response                                                                                               |
| ------------------- | -------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| `#/overview`        | Coverage, explicit origins, source register and hypotheses     | Four metric tiles and competitor cards precede the strongest procurement/AI observations; mobile full page is 4,775px | Editorial briefing led by an existing finding; research context in a secondary rail                           |
| `#/benchmarking`    | Semantic table, category filters, gaps, correct unknown labels | Dense text and citation codes across four products; phone comparison requires contained horizontal scroll             | Keep the table; add focused comparison/dimension navigation and contextual evidence                           |
| `#/positioning`     | Methodology, caveats and supplied coordinates                  | Four positioned marks are not interactive; mapping a point back to messaging requires reading separate cards          | Select a company to reveal its exact headline, themes, rationale and citations                                |
| `#/opportunities`   | Assumptions, rationale and validation already exist            | Long sequential cards make it difficult to see the question before its explanation                                    | Categorical field notes and progressive disclosure; no invented radar scores                                  |
| `#/battlecards`     | Competitor selector, win/loss caveats, objections/discovery    | Important qualification prompts have little distinction from surrounding text                                         | Foreground the conversation and possible loss scenario; expandable source reasoning                           |
| `#/recommendations` | Audience, priority, action, experiment and proposed metric     | Four repeated sections compete; relationship to source evidence is easy to overlook                                   | Action narrative with a visible proof requirement and citation path; retain existing priorities               |
| `#/ai-workspace`    | Input validation, drafts, evidence, simulation and exports     | Form density and multiple nested containers; “AI” language can outrun the public fixed-rule experience                | Clear creation/evidence/simulation stages and a persistent free-simulation label; preserve all recovery paths |

[Desktop overview](baseline/overview-desktop.png) · [Mobile overview](baseline/overview-mobile.png) · [Positioning](baseline/positioning-desktop.png) · [Evidence on mobile](baseline/evidence-mobile.png).

## Cross-cutting audit

**Identity and first impression:** consistent light surfaces, indigo accent, rounded cards, icon tiles and generic “workspace” chrome. These support familiarity but do not express an ownable research/editorial character. The frequent sparkle/AI treatment also overemphasizes generation relative to traceability. This is design judgment, not a measured preference result.

**Navigation:** seven routes and project switching work, with hash links and keyboard focus. A 250px sidebar is a large fixed commitment on desktop; long project names truncate. The AI workspace appears both in navigation and project selection. Curated selection resets on refresh; users must reselect the commerce case. Preserve behavior until a separate persistence decision is approved.

**Hierarchy and reading:** bounded type and ample spacing are strengths. Repeated borders, badges and disclaimers flatten importance. Mobile overview is over five 844px viewports tall. On the briefing, a compact truthful provenance line plus contextual details can reduce repeated chrome without hiding trust information. Do not shorten actual research limitations out of exports.

**Interaction and discoverability:** filtering and exports are functional. Sources are small code buttons; the benefit of opening them is not always apparent. The positioning diagram is static. Evidence inspection is a modal that prevents parallel reading; its mobile first view puts metadata before the excerpt. A desktop evidence dock and mobile full-screen dialog should prioritize excerpt + attribution + limitation, while retaining dates/URL.

**Relationships:** record-level evidence links exist, but are distributed across modules. The source viewer already lists uses in claims, opportunities and recommendations; it omits overview/narrative/battlecard uses. A complete read-only citation index can expose existing relationships. Shared source IDs are not proof of causality or strategic linkage.

**States:** empty workspace, no-match evidence search, invalid route and retry states exist. Local dataset loading is honest, but mentions “demo” while the app has public-source workspaces too. There is no live research progress feed. Future loading design must not imply browsing, analysis or verification that is not happening.

**Accessibility/responsiveness:** fourteen route/viewport axe scans found no reported WCAG A/AA violations; eight scans include incomplete checks requiring manual inspection. Main page width stays within 1440/390px. Evidence closes with Escape and focus returns to its source button. A representative incomplete rule is serious `aria-prohibited-attr` on the benchmark filter’s generic labelled div; semantic grouping needs manual review in 6B. This is not a screen-reader, zoom or complete WCAG audit. See [baseline record](VISUAL_QA_BASELINE.md).

**Performance:** no runtime external font/analytics requests were observed. The Pages entry JS is 426,821 raw bytes, 128,393 bytes under local gzip; these are artifact sizes, not LCP or network transfer measurements. Both curated data chunks are requested on startup. No chart/motion library is needed for the first improvement. Global CSS is large (3,239 lines) and tightly shared, so a replacement component system would increase migration risk.

## Priorities

1. Put the existing consequential finding and its cited interpretation before overview metrics.
2. Keep evidence, uncertainty and research date one interaction away, with the key trust label always visible.
3. Make the existing landscape and literal theme labels selectable without implying measured rankings.
4. Turn long insight text into headline → implication → evidence → caveat → next validation.
5. Add reading/presentation modes only after comprehension and keyboard tasks pass.

The main risk is a more persuasive interface making an unvalidated interpretation look more authoritative. Expressiveness must increase inspectability, not apparent certainty.
