# MarketLens AI — from competitor research to GTM decisions

A personal product marketing portfolio project for B2B SaaS teams. The public experience combines a labelled synthetic demo, a curated public-source commerce case study and a free evidence-input simulation. **Live AI analysis has not been validated and is unavailable in the public demo.**

## 1. The problem

Competitive research often ends as a feature spreadsheet or a collection of vendor headlines. PMMs still need to decide which audience to prioritize, what positioning to test, how to equip sales and what evidence is missing. Unsupported comparisons can become campaign claims before anyone checks the source.

MarketLens makes that decision process visible: source → scoped observation → interpretation → hypothesis → proposed GTM experiment. Missing evidence stays unknown.

## 2. Who it serves

The primary audience is B2B SaaS Product Marketing Managers. Competitive analysts need traceable comparisons; GTM teams need defensible priorities; sales-enablement teams need conditional battlecards and useful discovery questions. Recruiters can explore these PMM artifacts without an account or API key.

## 3. Product vision

Create an evidence-led workspace that helps a marketer explain **what a competitor says, what it could mean, and what to validate next**. Six connected modules translate the same evidence into market context, benchmarking, messaging, opportunities, battlecards and GTM recommendations.

This is a portfolio demonstration, not an enterprise CI service. The goal is credible reasoning and usability, not a claim of exhaustive research or autonomous strategy.

## 4. Competitive landscape used for the case study

The researched example compares Salesforce Commerce Cloud with Shopify Plus/B2B materials, Adobe Commerce and BigCommerce. In the selected vendor sources, Salesforce emphasizes connected commerce/Sales context (SF-01/SF-03); Shopify emphasizes B2B buying/catalogs and operational assistance (SP-01/SP-03); Adobe describes complex account/purchasing workflows and distinct offerings (AC-01/AC-02); BigCommerce describes procurement, buyer portals and open APIs (BC-01/BC-04).

These are scoped vendor-described themes, not tested competitive rankings. Exact passages, URLs, retrieval dates and limitations are in the [source register](COMMERCE-SOURCE-REGISTER.md), retrieved 9 December 2026. Prices are not normalized into an invented total-cost comparison.

## 5. Key product decisions

- **Demo first:** a complete fictional dataset makes every module explorable without cost or credentials.
- **Separate origins:** the researched commerce case is distinct from synthetic material; neither is automatically human-verified.
- **Evidence next to strategy:** source buttons expose the actual supporting excerpt and its limitations.
- **Unknowns over guesses:** missing capability detail does not become a competitor weakness.
- **Experiments over certainty:** opportunities and success metrics describe proposed learning, not proven demand or achieved results.
- **Public simulation only:** recruiters can inspect the workflow without exposing a paid backend.

## 6. Research methodology

The commerce case uses a finite snapshot of selected official public pages: 16 evidence records from ten pages. Each record tracks attribution, URL, dates, excerpt, supported claim and limitations. Forty benchmark fields include 34 supported fields and six explicit unknowns. **85% coverage is not 85% accuracy**; vendor claims and testimonials were not independently tested. See [methodology](COMMERCE-RESEARCH-METHODOLOGY.md).

The evaluation framework adds separate synthetic complete, limited and contradictory scenarios. Automated citation/schema checks cannot establish semantic support; a human worksheet and seven-dimension rubric assess reasoning, uncertainty and actionability. No real-model quality result is claimed.

## 7. Positioning strategy

For a Salesforce-oriented narrative, test whether a connected account-to-order-to-service workflow resonates with buyers who need that context. Do not assume account pricing alone is unique, dismiss competitors as unsuitable for B2B, or treat a positioning map as measured market share.

The message is conditional: demonstrate the workflow, confirm entitlements and ask which buying/operational problem matters. Alternative explanations and buyer validation remain part of the hypothesis. See [positioning methodology](COMMERCE-POSITIONING-METHODOLOGY.md).

## 8. GTM recommendations

Proposed PMM work includes a connected-workflow message test, a buyer-owned commercial evaluation worksheet, procurement discovery training and a task-based AI workflow-clinic concept. Each includes an audience, evidence rationale, experiment and proposed learning metric. For example, test commercial-terms comprehension with evaluators before assuming a cost advantage.

These activities have not run. No conversion uplift, revenue, market demand or campaign result is asserted, and no spend is authorized. See [GTM rationale](COMMERCE-GTM-RATIONALE.md) and [battlecards/report](COMMERCE-RESEARCH-REPORT.md).

## 9. Technical implementation and attribution

React, TypeScript and Vite deliver a static dashboard with hash navigation, local drafts and report exports. Strict schemas preserve source references and trust labels. The repository includes an optional server-side OpenAI adapter and durable cost controls for transparency; the Pages build excludes its network client and publishes no backend. Tests cover both the original local workflow and the public subdirectory build.

The original [bonus414/ai-competitor-toolkit](https://github.com/bonus414/ai-competitor-toolkit) supplied research methodology, templates and Claude-oriented scripts. This project adds the MarketLens product identity, PMM module experience, evidence/trust models, curated commerce study, local workflow, mock/disabled adapter architecture, evaluation and static deployment. The upstream README/scripts remain preserved. **MIT — Copyright (c) 2025 bonus414.**

## 10. Limits and future opportunities

Research is a snapshot, not continuous monitoring. Browser storage is unencrypted and supports one current draft. Simulation applies fixed rules and does not perform semantic AI analysis. A separately approved live pilot is still required to test genuine model quality; a public live backend would also need authentication and durable shared accounting. No interviews, customer outcomes, campaign results or deployment success should be inferred from this case study.

Explore the [repository](https://github.com/ishitasingh-art/competitive-intelligence-engine). The intended [GitHub Pages demo](https://ishitasingh-art.github.io/competitive-intelligence-engine/) remains subject to the [deployment status and setup](DEPLOYMENT.md).
