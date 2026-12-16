# MarketLens AI

**From competitive intelligence to actionable GTM strategy.**

### [Explore the live demo →](https://ishitasingh-art.github.io/competitive-intelligence-engine/)

An evidence-driven competitive intelligence and GTM strategy workspace for B2B product marketers. Turn competitor research into positioning hypotheses, sales conversations and testable marketing priorities—with the source and its limitations visible.

**Release candidate:** the Fieldnote workspace and Presentation Mode on `phase-7-release-readiness` await approval; the live link above serves the earlier published release. [Readiness report](docs/phase7/README.md).

[Portfolio case study](docs/PORTFOLIO-CASE-STUDY.md) · [Interview guide](docs/INTERVIEW-GUIDE.md) · [Salesforce commerce study](docs/COMMERCE-CASE-STUDY.md)

**Public demo:** no login, API key or backend. Explore curated research and free, deterministic evidence simulation. The optional OpenAI integration is implemented for local use, disabled by default and **not live-validated**. The public site cannot run it.

## The product marketing problem

Feature spreadsheets and vendor headlines rarely explain what to position, how to handle an objection or which buyer problem to validate next. MarketLens connects **source → observation → interpretation → hypothesis → proposed GTM experiment**, keeping missing information and uncertainty visible.

| Audience                          | Use case                                                            |
| --------------------------------- | ------------------------------------------------------------------- |
| Product Marketing Managers        | Develop evidence-linked messaging and differentiation hypotheses    |
| Competitive Intelligence Analysts | Compare capabilities and commercial terms; expose research gaps     |
| GTM Strategy teams                | Prioritize proposed experiments and validation work                 |
| Sales Enablement teams            | Prepare conditional battlecards, objections and discovery questions |

## Six core modules

| Module                                  | Marketing decision it supports                                            |
| --------------------------------------- | ------------------------------------------------------------------------- |
| Market Overview / Intelligence Briefing | Understand the landscape, threats and research coverage                   |
| Competitor Benchmarking                 | Compare features, pricing, audiences and proof without filling unknowns   |
| Positioning & Messaging                 | Examine value propositions and editorial positioning hypotheses           |
| Opportunity Intelligence                | Frame opportunities with assumptions and validation steps                 |
| Sales Battlecards                       | Discuss where to compete, when to qualify out and what to ask buyers      |
| GTM Recommendations                     | Turn findings into proposed messaging, content and enablement experiments |

The separate **AI Research Workspace** accepts a product, up to three competitors and manual/JSON evidence. Run free simulation, inspect citations, save one local draft and export Markdown, JSON or a complete draft. URLs are references; the app does not collect websites.

## Take a two-minute tour

1. Open **Market Overview** (Intelligence Briefing) and choose **B2B commerce · Public-source case study**.
2. Inspect the lead finding’s sources, then compare Salesforce Commerce Cloud, Shopify Plus, Adobe Commerce and BigCommerce in **Competitor Benchmarking**.
3. Explore **Positioning & Messaging**, then follow an opportunity into its assumptions and validation plan. Recommendations are proposals, not measured results.
4. Review a battlecard and a GTM experiment; select **Present intelligence** for six source-linked chapters, then exit to your workspace context.

The release candidate adds the Fieldnote evidence dock, connected competitor selection, Opportunity Stories, GTM Action Studio, reading mode and optional Presentation Mode. [Guided demonstration and capability disclosures](docs/phase7/PORTFOLIO-DEMO.md). These candidate interfaces are not yet deployed.
Module links use hashes, such as [Sales Battlecards](https://ishitasingh-art.github.io/competitive-intelligence-engine/#/battlecards). Refresh resets the curated selector to the synthetic project; reselect the commerce study when needed. Drafts restore in the same browser when storage is available.

## Salesforce Commerce Cloud case study

An independent portfolio study asks: **how could Salesforce make connected B2B buying relevant when competitors also describe credible procurement and commerce capabilities?** It compares one baseline product with three competitors using **16 evidence records from ten official pages**, retrieved **9 December 2026**.

The proposed direction is to test an account-to-order-to-service workflow narrative, acknowledge overlapping competitor strengths and validate commercial/entitlement details. Three battlecards and four proposed GTM activities translate research into enablement and learning plans. These activities have not run; no customer adoption, revenue impact or campaign results are claimed.

[Case study](docs/COMMERCE-CASE-STUDY.md) · [Source register](docs/COMMERCE-SOURCE-REGISTER.md) · [Positioning methodology](docs/COMMERCE-POSITIONING-METHODOLOGY.md) · [GTM rationale](docs/COMMERCE-GTM-RATIONALE.md)

## Research and product decisions

- **Evidence beside the claim:** researched records preserve source URLs, dates, exact excerpts, attribution and limitations. Vendor assertions remain vendor assertions, not independently tested facts.
- **Unknowns stay unknown:** 34 of 40 commerce comparison fields have source support. **85% coverage is not 85% accuracy.** Missing detail does not prove a competitor lacks a feature.
- **Separate fact from strategy:** positioning maps, opportunities and recommendations are editorial interpretations or hypotheses. Learning metrics are proposed targets, not achieved results.
- **Separate data origins:** fictional companies and evidence are explicitly synthetic; the public-source study is a distinct workspace. No source is automatically human-verified.
- **Accessible exploration before paid AI:** a static simulation makes the portfolio reviewable without credentials or billing. AI-assisted implementation follows the product owner's PMM direction, research requirements and scope decisions; it is not evidence of customer validation.

[Research methodology](docs/COMMERCE-RESEARCH-METHODOLOGY.md) · [Product decisions and contributions](docs/PORTFOLIO-CASE-STUDY.md)

## Application screenshots

Candidate screenshots below show curated research, editorial interpretation and source inspection; none represents validated live AI output.

![Release candidate: Salesforce intelligence briefing](docs/phase7/captures/after-overview-1440.png)

![Release candidate: connected competitor landscape and messaging](docs/phase7/captures/after-positioning-1440.png)

![Release candidate: optional intelligence presentation](docs/phase7/captures/after-presentation-1440.png)

## Technical architecture

**React + TypeScript + Vite**, plain CSS, Zod validation and hash navigation deliver a static application on GitHub Pages. Curated datasets and a deterministic simulator run locally in the browser. A source viewer and shared schemas check evidence references and trust states. Vitest and Playwright cover logic, desktop/mobile flows and configured accessibility checks.

The Pages build replaces the live API client with a no-network stub and publishes only verified `dist/` files. The optional **Node.js/OpenAI adapter and SQLite cost ledger remain local-only source**, outside the public artifact. Keys stay server-side; paid execution remains disabled. [Deployment and safety details](docs/DEPLOYMENT.md) · [Optional AI architecture](docs/LIVE-AI-ARCHITECTURE.md)

## Run locally

Install Git and **Node.js 24 LTS, version 24.12+**; npm is included.

```sh
git clone https://github.com/ishitasingh-art/competitive-intelligence-engine.git
cd competitive-intelligence-engine
npm ci
npm run dev
```

Open **http://localhost:3000/**. Stop with Ctrl+C. No `.env`, backend or key is required for simulation.

For the public build: `npm run build:pages`, then `npm run preview:pages`; open **http://localhost:3001/competitive-intelligence-engine/**. [Full verification and deployment instructions](docs/DEPLOYMENT.md) include browser setup. Run `npm run check`, `npm run format:check`, `npm run eval:validate` and browser suites before publishing.

## Current limitations

Research is a dated snapshot, not monitoring or independent product testing. Simulation uses fixed rules and misses semantic contradictions. The [offline evaluation framework](evaluation/README.md) prepares complete, limited and contradictory scenarios, a rubric and human review; genuine model quality and account compatibility remain untested. Valid citations alone do not prove reasoning quality.

One current draft uses **unencrypted, origin-scoped browser storage**. Use only public or labelled synthetic data; no credentials or confidential information. There is no collaboration, automated collection, encrypted project library, CSV export or dedicated PDF generator. No customer interviews, usage outcomes, time savings or business performance are established. The optional backend is not a public multi-user service and is not deployed.

## Original open-source attribution

Built on the methodology and templates of [bonus414/ai-competitor-toolkit](https://github.com/bonus414/ai-competitor-toolkit), originally designed around Claude Code and Playwright MCP.

**MIT License — Copyright (c) 2025 bonus414.** The original [LICENSE](LICENSE), [upstream README](docs/UPSTREAM-README.md), templates, setup guide, examples and research scripts are preserved. MarketLens adds the PMM application, evidence/trust models, commerce case, simulator, optional disabled adapter, evaluation and static deployment. Attribution also appears in the app and exports. Legacy scripts are not part of the app or deployment; Claude Code and Playwright MCP are not required to use MarketLens.

Runtime dependency notices are distributed in [third-party-notices.txt](public/third-party-notices.txt).
