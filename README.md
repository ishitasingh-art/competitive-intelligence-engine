# MarketLens AI

**From competitive intelligence to actionable GTM strategy.**

A static portfolio workspace for B2B Product Marketing Managers, Competitive Intelligence Analysts, GTM Strategy teams and Sales Enablement professionals.

**Phase 4B adds a genuine OpenAI adapter and local server, server-enforced usage controls, and local draft saving. Live AI remains disabled pending explicit billing approval.** Simulation and both curated projects still need no key, account or paid service. No billable API call, scraping, deployment or merge into `main` was performed.

- [Phase 4B completion report](docs/PHASE-4B-COMPLETION.md)
- [Real AI architecture](docs/LIVE-AI-ARCHITECTURE.md)
- [Model choice, official pricing and cost examples](docs/MODEL-PRICING-ASSESSMENT.md)
- [Beginner API configuration guide](docs/API-CONFIGURATION.md)
- [Implemented cost controls and their limits](docs/LIVE-AI-COST-CONTROLS.md)
- [Security and privacy limitations](docs/PHASE-4B-SECURITY.md)

## Phase 4C — offline provider evaluation

Phase 4C adds three labelled synthetic scenarios (complete, limited and contradictory evidence), deterministic checks, a seven-dimension human rubric and per-output worksheets. **No paid API call, activation or spending-limit change is included.**

- [Evaluation guide and fixtures](evaluation/README.md)
- [Human scoring rubric](docs/EVALUATION-RUBRIC.md) and [review worksheet](docs/EVALUATION-WORKSHEET.md)
- [Future approved live-test checklist](docs/APPROVED-LIVE-TEST-CHECKLIST.md)
- [Phase 4C completion report](docs/PHASE-4C-COMPLETION.md)

```sh
npm run eval:validate
npm run eval:prepare
npm run eval:mock
```

`eval:mock` intentionally exits 1 for Scenario C's known simulator conflict-detection gap. A/B structural passes are not quality scores; all generated reports require human review. Files go to ignored `work/evaluation/`. The framework never loads a key or calls the provider.

## Curated projects and local research workspace

Use the project selector at the top of the application:

| Project                                   | Contents                                                                                                                                                | Trust boundary                                                                                     |
| ----------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| Commerce platform landscape               | Fictional Northstar baseline, Cartwise, Meridian and Openlane; 15 invented source records                                                               | All companies, prices, dates, excerpts and strategy are synthetic                                  |
| B2B commerce · Public-source case study   | Salesforce Commerce Cloud baseline; Shopify Plus, Adobe Commerce and BigCommerce; 16 evidence records from 10 official pages, retrieved 9 December 2026 | Vendor-described capabilities and source observations; no independent testing or human fact review |
| AI Research Workspace · Evidence analysis | User-created project and public or labelled synthetic excerpts                                                                                          | Untrusted input; simulation or explicitly configured AI; no automatic verification                 |
| New workspace · empty                     | Intentional empty state                                                                                                                                 | Curated workspace editing is not implemented; use AI Research Workspace for local creation         |

This is independent portfolio research, not vendor-authored or endorsed competitive intelligence. The researched project has **40 benchmark fields: 34 supported, six unknown, no established conflicts**. Its 85% completeness is not an accuracy score. The synthetic project retains its separate intentional conflict.

## AI Research Workspace — beginner walkthrough

1. Select **AI Research Workspace · Evidence analysis** in the project selector or sidebar.
2. Enter a product, its HTTPS website/description, up to three competitors, the target customer and research objective. Website addresses are references only; they are never fetched or treated as collected evidence.
3. Add source titles, exact URLs, excerpts, observation dates, source types and untrusted verification labels, or import the documented JSON format.
4. Inspect source records, then choose **Run simulated analysis**. No model or API runs. With no evidence, outputs remain unknown.
5. Explore seven structured categories, inspect evidence references, and export Markdown or JSON with the correct simulation/AI labels.
6. Optional: choose AI-powered mode and check backend availability/usage. Live calls require a configured, explicitly approved server, evidence and acknowledgement of off-device processing. This release leaves live mode disabled.

One current created project is automatically saved in this browser and restored on refresh. Use **Local draft saving and complete backup** to export/import a complete draft or delete it. Browser storage is not encrypted private storage: use public or labelled synthetic material, never credentials or confidential information. Adding/removing evidence or changing mode clears stale output. Complete draft JSON, evidence JSON and report JSON are different formats. Imports replace the current draft; export first. Storage failures are clearly marked session-only.

The mock uses exact supplied excerpts and limited review/hypothesis templates. It is **not** a semantic feature extractor, contradiction detector or validated strategy generator. It does not recycle the commerce dataset. Source-backed fact promotion and automatic human verification are blocked for untrusted-input results.

- [AI architecture](docs/AI-ARCHITECTURE.md)
- [Evidence input guide and JSON format](docs/EVIDENCE-INPUT-GUIDE.md)
- [Mock provider behavior and limits](docs/MOCK-PROVIDER.md)
- [Future security and cost-control plan — no paid integration activated](docs/AI-SECURITY-COST-PLAN.md)
- [Phase 4A completion report](docs/PHASE-4A-COMPLETION.md)

## Six curated intelligence modules

- **Market Overview:** executive interpretation, competitor cards, research coverage, threats and opportunity hypotheses.
- **Competitor Benchmarking:** features, pricing/packaging, ICP, integration, customer proof and AI comparison; category and evidence-gap filters.
- **Positioning & Messaging:** vendor headlines or invented demo headlines, audience descriptions, editorial themes and an illustrative positioning map with a researched methodology.
- **Opportunity Intelligence:** three hypotheses with evidence caveats, assumptions and validation plans. These are not validated demand.
- **Sales Battlecards:** one per competitor, acknowledging strengths, fit limitations, conditional differentiation, objections, discovery and evidence.
- **GTM Recommendations:** four prioritized actions per project, with rationale, proposed experiments and metrics. Researched actions include target audiences.

The evidence viewer supports source-specific inspection, search, exact public links for real sources, dates, supporting excerpts, verification labels and limitations. Mock `.example` demo URLs remain non-clickable identifiers. Markdown export includes the selected project’s six modules and source register; projects cannot leak into each other’s report. Native dialogs, responsive navigation, visible focus and explicit loading/empty/error states support the shared interface.

## Run locally — beginner instructions

Install **Node.js 24 LTS, version 24.12+**, from [nodejs.org](https://nodejs.org/). npm is included. Open Terminal or PowerShell, then run:

```sh
git clone https://github.com/ishitasingh-art/competitive-intelligence-engine.git
cd competitive-intelligence-engine
git switch phase-4c-ai-evaluation
npm ci
npm run dev
```

Open **http://localhost:3000/#/ai-workspace**. For the optional disabled API, open another terminal in this folder and run `npm run server`; no credential or ledger is needed for disabled status. See the [configuration guide](docs/API-CONFIGURATION.md) before any later approved activation. Keep the terminal open while using the application. Stop with **Ctrl+C**. If you already cloned the repository, run `git fetch origin`, switch to `phase-4c-ai-evaluation`, then run `npm ci` and `npm run dev`.

If port 3000 is occupied, use `npm run dev -- --port 3001` and open the printed address. In a restricted environment with an unwritable npm cache, use `npm ci --cache ./work/npm-cache`.

For a production-build preview, stop the development server and run:

```sh
npm run build
npm run preview
```

The static website is generated in `dist/`. Preview serves that build locally; it is not a production hosting server. Static free-tier hosting is compatible, subject to provider terms. Nothing deploys automatically.

## Read the case study

- [Recruiter-friendly commerce case study](docs/COMMERCE-CASE-STUDY.md)
- [Research methodology and limitations](docs/COMMERCE-RESEARCH-METHODOLOGY.md)
- [Evidence/source register](docs/COMMERCE-SOURCE-REGISTER.md)
- [Positioning methodology](docs/COMMERCE-POSITIONING-METHODOLOGY.md)
- [GTM rationale](docs/COMMERCE-GTM-RATIONALE.md)
- [Full researched Markdown report](docs/COMMERCE-RESEARCH-REPORT.md)
- [Phase 3 completion report](docs/PHASE-3-COMPLETION.md)
- [Phase 2 historical completion report](docs/PHASE-2-COMPLETION.md)

Run `npm run docs:research` to regenerate the register and full report from the validated local records. That script renders local data only; it does not fetch sources or perform research. Add evidence only after actual source review, then run the validator and tests. See [AGENTS.md](AGENTS.md).

## Technology and data architecture

React, TypeScript and Vite produce a static client application; an optional local Node server supplies the AI boundary and a built-in SQLite usage ledger. Plain CSS and shared React components provide the interface; Lucide supplies local SVG icons. Zod validates records at load time. Vitest, Playwright and axe-core cover integrity, interaction and configured accessibility checks. No external fonts or trackers are loaded.

```text
src/App.tsx                 Project selection, shell, routes and export
src/components/             Shared UI, evidence and methodology dialogs
src/modules/                Six curated views and the new AIWorkspace workflow
src/components/ai/          Guided project, evidence and simulation interfaces
src/lib/ai/                 Shared schemas, mock, backend client, local draft validation and exports
server/                     OpenAI transport, API, durable budget ledger and disabled configuration
src/data/demo.ts            Original synthetic dataset
src/data/commerce.ts        Curated public-source case study
src/lib/models.ts           Origin-discriminated schemas and integrity checks
src/lib/analysis.ts         Completeness, source search and selected-project report
src/lib/project-context.ts  Synthetic/researched presentation context
scripts/generate-case-study-docs.mjs  Local documentation rendering only
```

Synthetic and researched projects are distinguished by a literal `synthetic` discriminator, with additional requirements for real evidence. Validation checks project/source/claim origin, company ownership, reference integrity, review metadata, HTTPS source form, dates, matching comparison dimensions and battlecard coverage. It does not replace actual human fact checking. Human-verified claims require explicit human review metadata and human-reviewed evidence; none currently exist.

Hash routes work on static hosts without rewrites. Curated selection/filters remain in memory. The AI workspace auto-saves one current draft locally; switching to curated workspaces does not clear it. The optional local backend persists only usage accounting, not raw evidence. All enabled backend processes must share one durable ledger; public multi-user hosting is not implemented. Vite production preview/static hosting offers simulation and saved drafts; its development-only API proxy is not a production backend.

## Verification

```sh
npm run check
npm run format:check
```

`check` runs linting, TypeScript, unit tests and the production build. Individual commands: `npm run lint`, `npm run typecheck`, `npm test`, `npm run build`.

For desktop/mobile browser and automated accessibility tests:

```sh
npx playwright install chromium
npm run test:e2e
```

A minimal Linux system may need the OS libraries reported by Playwright. An existing compatible browser can instead be used:

```sh
PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH=/usr/bin/chromium npm run test:e2e -- --workers=2
```

On Windows PowerShell, set `$env:PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH` to your installed browser path first, or use Playwright’s managed browser command above. Stop a production preview on port 3000 before running browser tests: the test suite starts a development server and tests local module loading/error recovery.

Tests preserve the synthetic workflows and add researched source validation, origin separation, switching, evidence metadata/links, unknown and conflict handling, selected-project exports, and accessibility checks. Automated accessibility scans are not a full manual audit. No external vendor pages are fetched by tests; public link destinations are checked as attributes.

## Research boundaries

Official materials were reviewed as a finite public-source snapshot. Capabilities and testimonials remain vendor claims. No employee-count segmentation, market share, comparative ROI, implementation speed advantage or undisclosed price is invented. Shopify served an INR price; terms require confirmation. Adobe packages are distinguished, and its unresolved customer fragment is not filled with a fabricated outcome. Salesforce purchase-approval detail and all implementation costs remain unknown in this source set.

Strategic themes, map placement, opportunities and recommendations are interpretations. Metrics are proposed learning targets, not achieved campaign results. No current record is human-verified; a coding assistant reading a passage is not human review.

Manual/local JSON evidence ingestion and locally saved project creation are available in AI Research Workspace. Automatic collection, activated live AI, public API authentication, editable curated datasets, multi-project storage/history, scheduled monitoring, CSV export and a dedicated PDF generator are not implemented. A disabled genuine provider adapter, local backend, single browser draft and complete draft restore are implemented. Browser print styles apply to the current module. Secrets must never be committed or placed in `VITE_` variables, which are public browser code.

The complete original demo/researched-project regression suite remains in place. Phase 4B extends project/input/provider/export checks with mocked OpenAI responses, safe failures, token/cost/rate/concurrency/kill controls, local draft restoration and desktop/mobile accessibility checks. No npm dependencies or paid services were added. API account access, real model quality and billed behavior require a separately approved live smoke test.

## Original toolkit and MIT attribution

MarketLens AI builds on the research methodology and templates of [bonus414/ai-competitor-toolkit](https://github.com/bonus414/ai-competitor-toolkit), originally designed around Claude Code and Playwright MCP.

**MIT License — Copyright (c) 2025 bonus414.** The original [LICENSE](LICENSE), templates, setup guide, examples and four research scripts are preserved. The [original README](docs/UPSTREAM-README.md) is retained exactly. The application and exported reports visibly credit upstream.

Legacy instructions describe the original toolkit, not this application. Legacy scripts may contact websites and create files; they are not invoked by the app or its checks. A nested `scripts/package.json` retains their CommonJS behavior, while the new documentation-rendering script is an ES module. Neither Claude Code nor Playwright MCP is required to explore MarketLens AI.
