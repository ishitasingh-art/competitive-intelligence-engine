# Data storytelling strategy

> Phase 6A · 10 December 2026 · Research and isolated concepts only. Review target: v1.0.0 / `9b3faa0`. No production redesign, dependencies, paid AI or deployment changes.

## Narrative spine

**What we observed → why it could matter → what supports it → what remains uncertain → what to test next.**

The interface should make this chain easy to inspect without inventing a semantic relationship that the model does not store. An individual record can reveal its own supplied rationale/assumption/action fields. Connections across separate records are restricted to their explicit references unless a human-approved relation is added in a later scope.

## Encoding contract

| Data                   | Existing field / type                                                             | Suitable display                                              | Prohibited implication                                                            |
| ---------------------- | --------------------------------------------------------------------------------- | ------------------------------------------------------------- | --------------------------------------------------------------------------------- |
| Evidence inventory     | Actual array/reference counts                                                     | Number or count bar with denominator                          | Research truth, source quality or market size                                     |
| Coverage               | Supported / total claims; unknown/conflicting kept separate                       | Small labelled stacked/count strip and table                  | “85% accurate,” 85% confidence or equivalent capability possession                |
| Company positioning    | Two existing 0–100 editorial coordinates and rationale                            | Selectable labelled points with methodology and list fallback | Measured performance, market share, precision or a computed best product          |
| Messaging              | Stored headline/audience/theme strings                                            | Headline plus literal theme tiles/parallel text               | Sentiment, frequency, semantic distance, ownership of a territory or weighted DNA |
| Opportunity confidence | Low/Moderate in curated records; different low/unknown schema in workspace output | Word label + rationale in its native context                  | Numeric probability, attractiveness or normalized score across model types        |
| Priority               | Existing P1/P2/P3                                                                 | Ordered action groups labelled editorial                      | Newly computed ranking, ROI or certainty                                          |
| Impact/effort          | Text descriptions                                                                 | Text                                                          | Quantitative axes or bubbles                                                      |
| Evidence relation      | An object's `evidenceIds`                                                         | “Cites” edge/list, owner and source ID                        | Causality, proof of reasoning, strength proportional to line thickness            |
| Experiment             | Recommendation `experiment` / `metric` strings                                    | Proposed activity and learning criterion                      | Completed experiment, achieved metric or validated demand                         |
| Research journey       | Actual workspace step/input/validation/result state                               | Stage labels and real event feedback                          | Live crawling, exact completion percentage or human verification                  |

## Recommended visual forms

**Briefing:** one existing finding, whose type and supporting sources are visible. The prototype selects the first overview insight in existing order and labels it editorial selection. It does not create a new ranking. On mobile show the finding before count/context material.

**Landscape:** four existing points and descriptive axes. Same points across all modes; selecting a point reveals the exact company narrative/rationale. Avoid empty “white space” annotations because distance between narrative coordinates cannot establish market opportunity. Do not measure competitors' screen-space distances or compare them numerically.

**Messaging DNA:** the “DNA” metaphor means an inspectable composition of existing headline, audience, themes, mechanism/claim text where actually supplied and watchout. The model has no general structured mechanism score. Equal theme strips are text containers; their size and colour encode no analytical weight. Similar wording is not a measured similarity value. A controlled theme vocabulary would need explicit research coding before a cross-vendor heatmap is trustworthy.

**Opportunity field notes:** categorical confidence groups, segment text and expansion for assumptions/validation. The “radar” can mean an overview of questions, not a spider chart. A numeric radar is rejected because current data cannot support its axes. Do not translate Moderate/Low into percentages.

**Strategy trace:** expose exact citation links, and label any shared-source overlap literally. Use a structured source-use list before a graph. If a graph is later useful, edges are typed, selectable and available in a table. No physics animation should imply data change; layout coordinates are diagram layout only, never analytical positions.

**Presentation:** a user-controlled sequence of existing records. Every chapter keeps type, research date, citation access and relevant limitation. The prototype uses six existing records without adding conclusions. It is a narrative view, not a new Report Builder. Full existing exports remain available in the production app.

## Disclosure and uncertainty

Keep a compact origin/type/date line visible. Expand details to show exact excerpt, scope, caveats and unknowns. A high-impact headline must not silently promote a recommendation to a fact. Missing sources are visible; filtered-out records are explained. Genuine contradictions retain both statements and a resolution question; no smoothing or invented reconciliation.

Synthetic and public-source contexts remain separate. The public-source snapshot is dated 9 December 2026; this design review does not refresh the research. Prototypes copy the validated fixture, including all existing coordinates, IDs and confidence words, rather than ask a model to create more attractive examples.

## Trust/performance checks before any chart

Ask: what question does the visual answer better than a sentence or table? Which stored field determines each mark? Is the denominator explicit? Can keyboard/screen-reader users obtain the same information? Does it imply measurements we do not have? Does it retain unknown/conflict states? Can it render within the agreed bundle/device budget? If an answer is missing, prefer the text/table or defer the visual.

A source-valid visual can still support a bad interpretation. Task-based comprehension and human evidence review remain required.
