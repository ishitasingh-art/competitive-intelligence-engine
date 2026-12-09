# MarketLens AI — portfolio and interview guide

[Live demo](https://ishitasingh-art.github.io/competitive-intelligence-engine/) · [Portfolio case study](PORTFOLIO-CASE-STUDY.md) · [Research case](COMMERCE-CASE-STUDY.md)

Use these as preparation notes, not a claim of customer validation. Adapt the wording to your own voice. The public application is a static research/simulation portfolio; the optional OpenAI adapter is implemented but disabled and not live-validated.

## A 30-second introduction

“I directed MarketLens AI, a competitive intelligence portfolio for B2B product marketers. It connects competitor evidence to positioning hypotheses, sales battlecards and proposed GTM experiments across six modules. I defined the audience, product scope and evidence requirements, and worked with AI assistance on research assembly and software implementation. The deployed demo includes a Salesforce Commerce Cloud comparison and a free evidence simulator, with sources, unknowns and limitations visible. It demonstrates the workflow—not proven customer impact or validated live AI.”

## A two-minute product walkthrough

| Time      | Show                                                                | Explain                                                                                                                                                                   |
| --------- | ------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 0:00–0:20 | Market Overview; select **B2B commerce · Public-source case study** | “The problem is moving from a competitor spreadsheet to a defensible marketing decision. This is an independent Salesforce commerce study, not vendor-endorsed material.” |
| 0:20–0:45 | Competitor Benchmarking; open a source                              | “Every researched comparison references a dated excerpt. An unknown stays unknown. Coverage measures documented fields, not factual accuracy or superiority.”             |
| 0:45–1:05 | Positioning & Messaging and Opportunity Intelligence                | “The map is editorial. Connected account-to-order-to-service context is a hypothesis to validate with buyers, not a unique feature or measured market position.”          |
| 1:05–1:30 | Sales Battlecards and GTM Recommendations                           | “The three cards acknowledge competitor strengths. Recommendations specify an audience, experiment and learning goal; these activities have not run.”                     |
| 1:30–1:50 | AI Research Workspace                                               | “A marketer can supply evidence, simulate analysis and export it. This is fixed-rule simulation. The public build cannot call the optional OpenAI backend.”               |
| 1:50–2:00 | Methodology & trust / source viewer                                 | “The next step would be buyer discovery, human source review and a separately approved model evaluation. No adoption or revenue claim is attached to this project.”       |

On refresh, the curated selector returns to the fictional demo; reselect the commerce case. Prepare the project selector before a timed interview. Use the screenshots in the README if live access is unavailable.

## The problem and why these six modules

The working problem is that source collection alone does not tell a PMM what to position, how to respond in a sales conversation or what to validate. This is a product hypothesis informed by the intended PMM workflow, not completed user research.

| Module                   | Why it was prioritised                                                        |
| ------------------------ | ----------------------------------------------------------------------------- |
| Market Overview          | Establish the landscape and research gaps before interpretation               |
| Competitor Benchmarking  | Put overlapping capabilities, commercial terms and unknowns in one comparison |
| Positioning & Messaging  | Translate vendor themes into conditional buyer-relevant narratives            |
| Opportunity Intelligence | Require assumptions and a research plan before claiming demand                |
| Sales Battlecards        | Make research usable for discovery, qualification and objections              |
| GTM Recommendations      | Convert findings into a proposed experiment and learning objective            |

## Key product marketing decisions

Keep evidence visible alongside strategy; separate synthetic and public-source workspaces; acknowledge credible competing capabilities; compare workflows instead of counting generic AI labels; preserve unknowns; and describe learning metrics as targets rather than achieved results. Prioritise an account-free public demo over a paid integration that has not passed live evaluation.

In the commerce case, a connected-workflow story is worth testing when buyers need account, sales and service context. It is not evidence that Salesforce is always the best choice. Licensing, system boundaries and the buyer's actual workflow must be confirmed.

## Research and evidence methodology

The commerce snapshot uses 16 records from ten selected official pages, retrieved 9 December 2026. Each record includes company attribution, URL, date, exact excerpt, supported claim and limits. The assembly was AI-assisted. Vendor statements were not independently tested and no source is labelled human-verified.

Thirty-four of forty benchmark fields have source support. The remaining six are unknown. “85% coverage” is a research inventory measure, not 85% truth or a quality score. Different pricing scopes, currencies and quote terms are not converted into an invented total-cost ranking. Hypotheses cite evidence but still need buyer validation. [Methodology](COMMERCE-RESEARCH-METHODOLOGY.md)

## Architecture in everyday language

Think of the public app as an interactive workbook downloaded into the browser. React displays the screens, TypeScript helps catch inconsistent data and Vite packages the files. The source library and simulator work locally. Hash links let GitHub Pages serve every screen without a backend. Drafts stay in one browser's unencrypted storage; exports create downloadable copies.

A separate optional Node service contains the OpenAI adapter and a SQLite usage ledger. It binds to the local computer, is disabled by default and is not deployed. The Pages build substitutes a no-network client, so selecting or importing a draft cannot activate paid analysis. This is implemented separation, not a claim that live-model quality has been established.

## Trade-offs and challenges

| Choice or challenge                               | Response and remaining limit                                                                                     |
| ------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| Useful demo without API costs                     | Curated datasets and deterministic simulation; simulation has limited reasoning                                  |
| Credible research without pretending completeness | Dated excerpts, ownership checks and unknowns; vendor assertions still need human/product review                 |
| Avoid misleading pricing comparisons              | Show commercial conditions and gaps; do not invent implementation costs                                          |
| Public site without a secure shared backend       | Static hosting, disabled AI client and verified artifact; no collaboration or public live AI                     |
| Local continuity without a database service       | One browser draft and explicit export/delete controls; storage is unencrypted and origin-scoped                  |
| GitHub Pages subdirectory routing                 | Project-prefixed assets and hash routes, tested against the built site                                           |
| Accessibility differences on CI                   | Dialog opacity/label contrast were adjusted; assertions were retained and the suite rerun                        |
| Genuine contradictions in evaluation              | Separate synthetic conflict pairs and human review; the fixed-rule simulator's known miss remains visible        |
| Action runtime deprecation                        | Supported Node 24 action releases replaced Node 20 actions; a separate upstream `punycode` warning is documented |

The testing and debugging were AI-assisted engineering work under the product direction. Do not present them as unaided coding accomplishments. There is no measured user or business impact to report.

## My contribution versus AI assistance

**Product ownership:** I defined the PMM audience, six-module requirements, research/evidence expectations, strategic guardrails and phased priorities; reviewed and approved direction; and manually reviewed the deployed application.

**AI assistance:** source assembly, detailed analytical drafts, software architecture/implementation, tests, debugging, documentation and deployment execution were AI-assisted. I should explain the product choices I directed without claiming that I personally wrote every line or independently verified every vendor excerpt.

**Upstream contribution:** bonus414's MIT toolkit supplied the original methodology, templates and Claude-oriented scripts. Its copyright, licence, attribution and development history are retained. This is an extension of that foundation.

## Twenty interview questions and suggested answers

### 1. What problem does MarketLens solve?

“It demonstrates a way to connect competitor evidence with PMM decisions: positioning, enablement and proposed GTM experiments. The goal is to make the reasoning inspectable instead of stopping at a feature spreadsheet. I have not yet validated usefulness through customer research.”

### 2. Who is the primary user?

“B2B SaaS PMMs. Analysts, GTM strategists and sales-enablement teams are adjacent audiences. I scoped the core experience around a marketer who needs to explain what evidence means and what should happen next.”

### 3. How did you identify the need?

“I framed it as a portfolio product hypothesis about the gap between research collection and strategic use. I did not conduct discovery interviews. My next step would be to observe PMMs preparing a comparison or battlecard and test whether the workflow helps them.”

### 4. Why six modules?

“They follow the decision chain: understand the landscape, compare alternatives, frame positioning, identify hypotheses, equip sales and propose GTM actions. Shared evidence makes the modules connected rather than six disconnected reports.”

### 5. What did you personally contribute?

“I directed the audience, requirements, research framework, evidence standards, priorities and strategic constraints, and reviewed the deployed application. AI assistance handled much of the source assembly, analytical drafting and implementation. I distinguish those responsibilities rather than claim unaided engineering.”

### 6. What did the original open-source toolkit contribute?

“It supplied competitor research methodology, templates and Claude-oriented scripts. The project adds the web experience, evidence/trust structure, commerce example, simulator, optional adapter, evaluation and deployment. The original MIT attribution remains.”

### 7. Why use Salesforce Commerce Cloud for the case study?

“It provides a concrete B2B commerce context in which credible competitors describe overlapping capabilities. That makes workflow-level positioning more useful than a simplistic feature winner. It is an independent portfolio example, not a Salesforce engagement or endorsement.”

### 8. How did you choose competitors?

“Shopify Plus/B2B, Adobe Commerce and BigCommerce provide public materials on B2B buying and commerce workflows. The set supports a focused comparison; it is not an exhaustive market map, verified buying shortlist or market-share analysis.”

### 9. What is the main positioning hypothesis?

“Test connected account-to-order-to-service context with buyers who need sales and service continuity. Confirm licensing and workflows first. Competitors also describe strong B2B capabilities, so I would not claim that connected commerce or account pricing is exclusive.”

### 10. How do you prevent unsupported claims?

“Require dated source records, excerpts, ownership and trust labels; distinguish observation from inference; preserve gaps; and expose citations in the interface and exports. Validators catch structural problems, but a reviewer still needs to judge whether the evidence actually supports the statement.”

### 11. How do you handle missing or conflicting evidence?

“Missing detail stays unknown rather than becoming an absence claim. A real conflict should cite both statements and recommend clarification instead of inventing a reconciliation. The synthetic conflict scenario tests this explicitly; the simulator does not reliably detect those contradictions.”

### 12. How would you compare pricing fairly?

“Compare currency, geography, term, scope, entitlements, variable fees and implementation assumptions before ranking cost. The selected pages use different entry points, so the portfolio exposes ambiguity and proposes a buyer-owned checklist rather than calculating a false TCO.”

### 13. How do the battlecards help sales?

“They provide conditional differentiation, loss situations, objections and discovery questions with sources. They acknowledge rival strengths and steer the conversation toward buyer requirements. Their usefulness and any effect on wins still need to be evaluated with sellers.”

### 14. What GTM action would you prioritise?

“A connected-workflow demonstration and message test with qualified evaluators, after checking product entitlements. I would assess comprehension and relevance before investing in campaigns. The current learning targets are proposed, not achieved metrics.”

### 15. Is this really AI-powered?

“The public product is a curated research experience and fixed-rule simulator. A genuine server-side OpenAI adapter is implemented but disabled and not live-validated. I would describe the product as AI-ready and AI-assisted in development, and be explicit that the public demo does not run a model.”

### 16. How would you evaluate the real model?

“Use complete, limited and contradictory evidence scenarios; check JSON, schemas, source IDs, exact quotes, attribution and uncertainty; then have humans score citation support, relevance, restraint, reasoning, actionability, uncertainty and completeness. Valid citations do not establish a correct recommendation. Paid tests require separate approval.”

### 17. Why this technical architecture?

“A static React/TypeScript app is sufficient for a reviewable portfolio with local data and exports. It avoids a public backend and credential exposure. The optional local adapter is isolated so future model evaluation can happen separately without complicating the demo.”

### 18. What were the hardest trade-offs?

“Balancing a useful complete experience with evidence restraint and operational simplicity. I chose explicit gaps, dated research and free simulation over claims of exhaustive intelligence or untested live AI. Local storage improves continuity but supports only one unencrypted draft.”

### 19. How do you measure success today?

“Today I can substantiate a deployed working artifact and verification results: six modules, the researched example and automated checks. Those are delivery and coverage measures, not business outcomes. Next I would study PMM task usefulness and evidence comprehension, then define meaningful adoption and outcome measures.”

### 20. What would you do next?

“Observe target users, obtain human source review, test message/battlecard usefulness and run a separately approved live-model pilot. I would add monitoring, collaboration or a public backend only when validated needs justify the security and operational work.”

## Three resume bullets

- Directed MarketLens AI, a deployed six-module competitive intelligence and GTM portfolio for B2B product marketers, translating product requirements into positioning, battlecard and recommendation workflows through AI-assisted development.
- Established a research and evidence framework applied to an AI-assisted Salesforce Commerce Cloud comparison with three competitors, 16 dated source records and explicit separation of vendor assertions, unknowns and strategic hypotheses.
- Guided delivery of a simulation-only public demonstration and an offline AI evaluation framework covering complete, limited and contradictory evidence, with 152 unit tests and 88 browser cases verifying application behavior without paid API calls.

Use these as project achievements, not employment or commercial outcomes. Do not add users, revenue, time savings or campaign performance unless independently measured later. The tests validate software behavior; they do not prove model quality or research truth.
