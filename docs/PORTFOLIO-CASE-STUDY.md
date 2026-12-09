# MarketLens AI — turning competitor research into GTM decisions

**A product marketing portfolio project, directed by a PMM and implemented with AI assistance.**

[Explore the live application](https://ishitasingh-art.github.io/competitive-intelligence-engine/) · [Salesforce commerce study](COMMERCE-CASE-STUDY.md) · [Interview guide](INTERVIEW-GUIDE.md)

The deployed product combines six competitive intelligence modules, a curated public-source case study and an evidence-input simulator. The optional OpenAI adapter is implemented, disabled and not live-validated; the public site uses no paid AI or backend.

## 1. Problem identification

A competitor spreadsheet can show that vendors offer similar features without explaining what a marketer should do next. Positioning, sales preparation and campaign priorities still require interpretation—and unsupported claims can easily travel into customer-facing material.

The working problem was to make the path from research to decision inspectable. This was a portfolio problem definition, not a finding from completed customer interviews. No adoption, revenue impact or time-saving result is claimed.

## 2. Target audience

B2B SaaS Product Marketing Managers are the primary audience. Competitive Intelligence Analysts need traceability and gaps; GTM Strategy teams need priorities and validation plans; Sales Enablement teams need useful objections and discovery questions. Recruiters are a secondary audience who should be able to inspect the work without credentials or setup.

## 3. Product vision

Help a marketer explain **what the source says, what it might mean and what should be validated next**. The intended experience connects evidence to six reusable PMM artifacts rather than presenting unqualified AI answers.

The scope is an explorable portfolio demonstration. It does not claim continuous market monitoring, autonomous strategy or production enterprise readiness.

## 4. Product requirements

The product needed one baseline product and up to three competitors; feature and pricing comparisons; messaging and positioning analysis; opportunity hypotheses; battlecards; actionable GTM proposals; and exportable reports. Evidence records needed source URLs, research dates, excerpts, company ownership and explicit trust/uncertainty states.

Important constraints shaped the experience: preserve MIT attribution, use public or labelled synthetic data, keep credentials out of the frontend, avoid paid activation and make the portfolio accessible as a static site. Source observations, strategic interpretations, recommendations, unknowns and conflicts must remain distinct.

## 5. Feature prioritisation

| Priority   | Decision and rationale                                                                                                                        |
| ---------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| Core       | Market Overview establishes the landscape and research coverage before strategic conclusions                                                  |
| Core       | Competitor Benchmarking makes overlapping capabilities, commercial ambiguity and unknowns visible                                             |
| Core       | Positioning & Messaging translates source themes into conditional narratives                                                                  |
| Core       | Opportunity Intelligence requires assumptions and validation instead of declaring proven demand                                               |
| Core       | Sales Battlecards convert findings into objection handling and discovery questions                                                            |
| Core       | GTM Recommendations make the next experiment and learning objective concrete                                                                  |
| Supporting | Source inspection, exports and evidence-input simulation make the workflow reviewable and reusable                                            |
| Deferred   | Live public AI, automated collection, collaboration and a project database add cost and operational risk before research quality is validated |

The six modules follow a PMM decision sequence; they are not six separate AI services. This keeps the same research available across strategy and enablement.

## 6. Competitive research

The Salesforce Commerce Cloud example compares Shopify Plus/B2B materials, Adobe Commerce and BigCommerce. Selected official materials describe overlapping account buying, extensibility, procurement and AI capabilities. The useful question became how to differentiate around a buyer's workflow rather than claim exclusive feature possession.

The snapshot contains **16 evidence records from ten official public pages**, retrieved **9 December 2026**. Forty comparison fields contain 34 source-supported fields and six explicit unknowns: all four implementation costs, Salesforce buyer-defined approval details and a named Adobe customer outcome. **85% coverage is not 85% accuracy.** No genuine conflict was established in this finite source set; contradictory test evidence is separately labelled synthetic.

Each record retains a URL, date, exact excerpt, attribution, supported claim and limitation. AI-assisted source review is labelled as such; it is not human fact verification or independent product testing. Vendor testimonials do not establish causal outcomes. Public pricing is not normalized into an invented total-cost ranking.

[Research methodology](COMMERCE-RESEARCH-METHODOLOGY.md) · [Source register](COMMERCE-SOURCE-REGISTER.md)

## 7. Positioning and differentiation

The proposed Salesforce narrative is **connect B2B buying with account, sales and service context**, conditional on those workflows mattering to the buyer. Salesforce source records SF-01/SF-03 support that narrative direction; SP-01, AC-01 and BC-01 also describe credible competing B2B workflows.

The decision was to test a connected-workflow demonstration and confirm entitlements, rather than claim Salesforce is the only integrated platform or that rivals are unsuitable for enterprise B2B. Alternative explanations include buyer preference for packaged buying experiences, complex approval controls or an existing integration ecosystem.

The positioning map summarizes narrative emphasis with editorial coordinates. It is not measured market share, implementation speed or an independently validated ranking. Buyer interviews and comparable workflow evaluations would be needed to strengthen the hypothesis. [Positioning methodology](COMMERCE-POSITIONING-METHODOLOGY.md)

## 8. Sales enablement

Three competitor battlecards combine conditional differentiation, possible loss situations, objection responses, discovery questions and source references. They acknowledge rival strengths. Adobe's described approvals, Shopify's B2B catalogs and BigCommerce's procurement language are inputs to qualification, not weaknesses to dismiss.

A useful sales conversation asks which account structure, purchasing workflow, entitlement and integration the buyer actually requires. Unresolved requirements remain research tasks. The cards are portfolio examples, not vendor-approved sales materials or measured win-rate interventions. [Battlecards in the full report](COMMERCE-RESEARCH-REPORT.md)

## 9. GTM recommendations

| Proposed activity                | Audience and learning goal                                                                            |
| -------------------------------- | ----------------------------------------------------------------------------------------------------- |
| Connected-workflow message test  | B2B evaluation teams: assess whether the account-to-order-to-service story is understood and relevant |
| Buyer-owned commercial checklist | Procurement/finance: distinguish subscription terms, entitlements and total project cost              |
| Procurement discovery training   | Sales/solution consulting: map workflows and expose requirements that need product confirmation       |
| AI workflow clinic concept       | Commerce operators: compare user, task, input, output and control before using generic AI positioning |

Each recommendation has evidence, an audience, assumptions, an experiment and a proposed learning metric. Moderated sessions, role-plays and concept interviews are suggested next steps; none has been conducted. There are no campaign results or authorized paid activities. [GTM rationale](COMMERCE-GTM-RATIONALE.md)

## 10. Product development decisions and contributions

| Contribution                            | Responsibility represented in this project                                                                                                                                                                                                                               |
| --------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Product owner / PMM                     | Defined the B2B marketing problem, audience, six-module scope and desired outputs; directed the research framework and evidence requirements; set strategic constraints and priorities; reviewed/approved phase direction and manually reviewed the deployed application |
| AI-assisted research and implementation | Compiled the public-source example and drafted analytical artifacts under that direction; implemented UI, schemas, simulation, optional adapter, cost controls, tests, documentation and deployment; assisted technical debugging and verification                       |
| Upstream open source                    | Supplied the original competitor research methodology, templates and Claude-oriented scripts under MIT                                                                                                                                                                   |

The source assembly and detailed strategy wording were AI-assisted. The product owner's direction and approval do not imply manual verification of every vendor claim, authorship of every code line or completion of customer research. The user confirmed that the deployed application works after manual review; this is functional review, not a customer study.

A static React/TypeScript/Vite architecture keeps the demo easy to access. Hash navigation works on GitHub Pages without a server. Shared validation checks evidence ownership, exact quotes and trust states. Browser storage supports one draft with explicit privacy limits. The optional local Node/OpenAI adapter and durable SQLite usage ledger demonstrate an integration design without exposing a public service.

The public build replaces that client with a no-network stub, restricts imported/restored drafts to simulation and publishes only verified static assets. Original code history, licence and development branches are retained.

## 11. Testing and evaluation

Verification includes lint, types, formatting, 152 unit cases, 78 local-workflow desktop/mobile browser cases and ten built-Pages browser cases. The suites exercise sources, project switching, unknowns, exports, local restoration, malformed input, mocked provider failures, accessibility rules and the public no-backend boundary. Tests mock OpenAI; no provider credits are used.

The offline evaluation framework provides complete, limited and contradictory synthetic scenarios, deterministic integrity checks, a seven-dimension 1–5 rubric and a human worksheet. Schema compliance and valid citations cannot establish semantic support, strategic quality or usefulness. The simulator's known failure to identify both Scenario C conflicts is retained as a visible limitation, not hidden by changing the test.

No genuine model quality score is claimed. Automated accessibility and credential scans are useful checks, not complete audits. [Evaluation framework](../evaluation/README.md) · [Release verification](RELEASE-1.0.0.md)

## 12. Final outcome

MarketLens AI is publicly accessible on [GitHub Pages](https://ishitasingh-art.github.io/competitive-intelligence-engine/). Independent HTTP verification confirmed the page and entry assets load, and the product owner manually reviewed the application. The tangible outcome is a working portfolio that connects competitor evidence with positioning, enablement and proposed GTM work.

The project demonstrates product framing, feature prioritisation, research governance and strategic communication alongside AI-assisted software delivery. It does not establish customer adoption, revenue growth, time savings or validated demand. See the [release report](RELEASE-1.0.0.md) for final checks and publication status.

## 13. Limitations and future opportunities

Research is a dated vendor-source snapshot. Buyer interviews, independent workflow tests and human fact review remain future work. Fixed-rule simulation cannot establish truth or reliably reconcile contradictions. A separately approved live pilot must check model/account compatibility, costs, output quality and human scores before any paid activation.

One unencrypted, origin-scoped browser draft is supported; collaboration, monitoring and a project library are deferred. A future public backend would need authentication, abuse controls and shared accounting. The local backend remains private and disabled; the portfolio has no live AI endpoint.

Future product discovery should test whether the evidence-to-decision workflow is useful before adding more automation. No vendor endorsement or affiliation is claimed.

---

Built on [bonus414/ai-competitor-toolkit](https://github.com/bonus414/ai-competitor-toolkit). **MIT — Copyright (c) 2025 bonus414.** The original licence, research templates/scripts and archived upstream README are preserved. [Repository](https://github.com/ishitasingh-art/competitive-intelligence-engine)
