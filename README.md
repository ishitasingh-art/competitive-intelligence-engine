# MarketLens AI

**From competitive intelligence to actionable GTM strategy.**

An evidence-led competitive intelligence workspace for B2B SaaS Product Marketing Managers, Competitive Intelligence Analysts, GTM Strategy teams and Sales Enablement professionals.

Competitive research is useful when it changes a decision: what to position, which buyer problem to validate, how to prepare sales and what to test next. MarketLens connects competitor observations to positioning hypotheses, battlecards and proposed GTM experiments, while keeping source limits and unknowns visible.

[Portfolio case study](docs/PORTFOLIO-CASE-STUDY.md) · [Repository](https://github.com/ishitasingh-art/competitive-intelligence-engine) · [Deployment guide](docs/DEPLOYMENT.md)

## Try the Live Demo

**[Open the GitHub Pages demo](https://ishitasingh-art.github.io/competitive-intelligence-engine/)**

The [GitHub Actions build and all tests pass](https://github.com/ishitasingh-art/competitive-intelligence-engine/actions/runs/48365169587), but **publication is blocked: GitHub Pages is not enabled**. The link above currently returns 404 and is the intended project URL. Enable Pages and re-run deployment using the [setup guide](docs/DEPLOYMENT.md); see the [actual Phase 5 status](docs/PHASE-5-COMPLETION.md). No public deployment success is claimed.

The public build needs **no account, API key or backend**. It offers the synthetic demo, public-source commerce case study and free local evidence simulation. **Live AI is unavailable in the public demo; genuine AI analysis has not been validated.**

Suggested tour:

1. Explore **Market Overview**, then **Competitor Benchmarking**.
2. Select **B2B commerce · Public-source case study** to inspect vendor evidence, messaging, battlecards and GTM hypotheses.
3. Open source references and compare the interpretation with the actual excerpt and its limitations.
4. Select **AI Research Workspace**, create a project, add public or labelled synthetic evidence, run simulation and export a report.

Direct module links use hashes, for example [Sales Battlecards](https://ishitasingh-art.github.io/competitive-intelligence-engine/#/battlecards). On refresh the curated selector resets to the synthetic project; select the researched project again when needed. Local drafts restore in the same browser when storage is available.

## Six PMM intelligence modules

| Module                   | Decision it supports                                                                                                    |
| ------------------------ | ----------------------------------------------------------------------------------------------------------------------- |
| Market Overview          | Interpret the landscape, research coverage, competitive threats and possible differentiation                            |
| Competitor Benchmarking  | Compare features, pricing/packaging, ICP, integrations, AI capabilities and customer proof, with sources and unknowns   |
| Positioning & Messaging  | Compare value propositions, audiences and editorial themes; inspect an illustrative positioning map and its methodology |
| Opportunity Intelligence | Frame evidence-linked hypotheses, assumptions and validation work without claiming proven demand                        |
| Sales Battlecards        | Prepare conditional win/loss discussions, objections, discovery questions and supporting evidence                       |
| GTM Recommendations      | Prioritize proposed messaging, content, enablement and research experiments with learning metrics                       |

The evidence viewer exposes supporting excerpts, exact public URLs for researched records, dates and trust labels. Curated Markdown exports include all six modules and their source register. The separate AI Research Workspace supports project creation, manual/JSON evidence input, seven structured simulation categories, source inspection, local saving and Markdown/JSON/complete-draft exports.

## Three ways to explore

| Workspace                               | What it contains                                                                                                                           | Trust boundary                                                                                    |
| --------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------- |
| Commerce platform landscape             | Fictional Northstar baseline, Cartwise, Meridian and Openlane; 15 invented source records                                                  | Companies, pricing, excerpts, dates and strategy are synthetic                                    |
| B2B commerce · Public-source case study | Salesforce Commerce Cloud with Shopify Plus, Adobe Commerce and BigCommerce; 16 records from ten official pages, retrieved 9 December 2026 | Vendor-described capabilities and source observations; not independently tested or human-verified |
| AI Research Workspace                   | Your supplied public/labelled synthetic evidence and deterministic simulated output                                                        | URLs are references only; no website collection, real AI execution or factual verification        |

One current created draft is saved in **unencrypted browser localStorage**. Do not enter credentials or confidential/personal information. Complete draft JSON supports backup, restoration and deletion; import replaces the current draft. Evidence changes clear stale output. Storage failures are marked session-only. The public build opens imported/restored AI-mode drafts in simulation and clears model-generated output while preserving supplied evidence.

## Research methodology and strategy

The commerce case is a finite snapshot of selected official vendor material. Records preserve URLs, observation/publication dates, excerpts, supported claims and limitations. **34 of 40 comparison fields have support; 85% coverage is not 85% accuracy.** The six unknowns are retained, and no genuine conflict is invented for that case.

Vendor assertions and testimonials are not independent proof. Missing information does not establish a competitor weakness. Pricing terms/currencies are not normalized into an invented total-cost ranking. Positioning, market opportunities and GTM actions are interpretations or hypotheses; metrics are proposed learning targets, not campaign results.

- [Recruiter-facing portfolio story](docs/PORTFOLIO-CASE-STUDY.md)
- [Detailed commerce case study](docs/COMMERCE-CASE-STUDY.md)
- [Research methodology](docs/COMMERCE-RESEARCH-METHODOLOGY.md) and [source register](docs/COMMERCE-SOURCE-REGISTER.md)
- [Positioning methodology](docs/COMMERCE-POSITIONING-METHODOLOGY.md), [GTM rationale](docs/COMMERCE-GTM-RATIONALE.md) and [full report](docs/COMMERCE-RESEARCH-REPORT.md)

## Screenshots

Screens show the portfolio research/simulation experience; no screen represents validated live AI.

![Public-source commerce overview](docs/screenshots/phase3-overview-desktop.png)

![Competitive benchmarking](docs/screenshots/phase3-benchmarking-desktop.png)

![Evidence-driven simulation workspace](docs/screenshots/phase5-simulation-desktop.png)

[More screenshots and verification](docs/PHASE-5-COMPLETION.md).

## Run locally — beginner instructions

Install Git and **Node.js 24 LTS, version 24.12+**, from [nodejs.org](https://nodejs.org/). npm is included.

```sh
git clone https://github.com/ishitasingh-art/competitive-intelligence-engine.git
cd competitive-intelligence-engine
git switch phase-5-portfolio-launch
npm ci
npm run dev
```

Open **http://localhost:3000/**. Keep the terminal open; stop with Ctrl+C. For an existing clone, run `git fetch origin` and switch branches before `npm ci`. If the npm cache is unwritable, use `npm ci --cache ./work/npm-cache`.

To build and preview the exact static portfolio under its project path:

```sh
npm run build:pages
npm run preview:pages
```

Open **http://localhost:3001/competitive-intelligence-engine/**. Publishing requires GitHub Pages settings and a successful deployment workflow; [beginner setup steps](docs/DEPLOYMENT.md) are provided. Do not deploy the repository root or an ordinary local build.

## Architecture and safety

React, TypeScript and Vite deliver a static app with plain CSS, local Lucide SVGs, Zod schemas and hash routes. No trackers or remote fonts are loaded. Shared validators preserve source ownership, exact quotes, uncertainty and origin/trust boundaries. Unit tests use Vitest; desktop/mobile browser tests use Playwright and axe-core.

```text
src/App.tsx                Shell, project selection, hash navigation and curated exports
src/modules/               Six PMM views and local evidence workflow
src/components/            Shared design system, sources, drafts and result interfaces
src/data/                  Separate synthetic and public-source curated datasets
src/lib/                   Schemas, provenance checks, simulation, drafts and exports
config/deployment.ts       Exact GitHub Pages base-path policy
server/                    Optional local-only, disabled genuine AI adapter and usage ledger
evaluation/               Offline scenarios, integrity checks and human review artifacts
.github/workflows/pages.yml  Verify and publish dist/ only
```

Pages mode **replaces the live client with a no-network stub** and disables AI selection; no backend, credentials, usage ledger, source maps or scratch files are published. Artifact allowlist/marker checks and built-site acceptance tests run before upload. The optional Node/OpenAI backend remains source-only for transparency and separately approved local evaluation, with server-side keys and durable cost controls. No paid activation or validated real-model quality is claimed. See [deployment](docs/DEPLOYMENT.md), [AI architecture](docs/LIVE-AI-ARCHITECTURE.md), [security limits](docs/PHASE-4B-SECURITY.md) and [cost controls](docs/LIVE-AI-COST-CONTROLS.md).

## Verification and AI evaluation

```sh
npm run check
npm run format:check
npx playwright install chromium
npm run test:e2e
npm run build:pages
npm run test:pages -- --workers=2
```

Run builds sequentially: ordinary `check` writes `dist/`; rebuild with `build:pages` before public tests/deployment. On Linux an installed browser can be used with `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH=/usr/bin/chromium`. Automated accessibility scans are not a full manual audit.

The [offline evaluation framework](evaluation/README.md) includes complete, limited and contradictory synthetic scenarios, deterministic integrity checks, a [1–5 rubric](docs/EVALUATION-RUBRIC.md), [human worksheet](docs/EVALUATION-WORKSHEET.md) and [future approved live-test checklist](docs/APPROVED-LIVE-TEST-CHECKLIST.md). Valid citations do not prove reasoning quality. `npm run eval:mock` intentionally exits 1 because the existing simulator misses both Scenario C conflicts; no human quality scores or real-model results are fabricated.

## Current limitations

Research is a snapshot, not monitoring. Simulation uses fixed rules, not semantic AI. No real provider pilot, interviews, campaign outcomes or verified competitive advantage are claimed. One unencrypted browser draft is supported; no project library, collaboration, encrypted storage, automatic collection, CSV export or dedicated PDF generator. The local backend is not an authenticated public service and is not deployed. Static hosting can be free within GitHub terms/limits; no plan or domain has been purchased.

Completion history: [Phase 5](docs/PHASE-5-COMPLETION.md), [4C evaluation](docs/PHASE-4C-COMPLETION.md), [4B adapter](docs/PHASE-4B-COMPLETION.md), [4A mock workflow](docs/PHASE-4A-COMPLETION.md), [3 researched study](docs/PHASE-3-COMPLETION.md), [2 foundation](docs/PHASE-2-COMPLETION.md).

## Original toolkit and MIT attribution

MarketLens AI builds on the methodology and templates of [bonus414/ai-competitor-toolkit](https://github.com/bonus414/ai-competitor-toolkit), originally designed around Claude Code and Playwright MCP.

**MIT License — Copyright (c) 2025 bonus414.** The original [LICENSE](LICENSE), templates, setup guide, examples and four research scripts are preserved. The [upstream README](docs/UPSTREAM-README.md) remains unchanged. The new PMM product experience, data/trust architecture, researched case, simulation, optional disabled adapter, evaluation framework and Pages configuration are project additions. Attribution appears in the app and exported reports.

Legacy scripts may contact websites and create files; they are not used by the app, checks or deployment. Neither Claude Code nor Playwright MCP is required to explore MarketLens AI.
