# MarketLens AI

**From competitive intelligence to actionable GTM strategy.**

A static portfolio workspace for B2B Product Marketing Managers, Competitive Intelligence Analysts, GTM Strategy teams and Sales Enablement professionals.

**Phase 4A adds an AI Research Workspace with project creation, evidence input and deterministic simulated analysis, preserving both curated projects. No real AI provider is activated.** No API key, account, backend, database, paid service, live scraping or runtime AI integration is required. No public deployment or merge into `main` is included.

## Curated projects and local research workspace

Use the project selector at the top of the application:

| Project                                  | Contents                                                                                                                                                | Trust boundary                                                                                     |
| ---------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| Commerce platform landscape              | Fictional Northstar baseline, Cartwise, Meridian and Openlane; 15 invented source records                                                               | All companies, prices, dates, excerpts and strategy are synthetic                                  |
| B2B commerce · Public-source case study  | Salesforce Commerce Cloud baseline; Shopify Plus, Adobe Commerce and BigCommerce; 16 evidence records from 10 official pages, retrieved 9 December 2026 | Vendor-described capabilities and source observations; no independent testing or human fact review |
| AI Research Workspace · Local simulation | User-created project and public or labelled synthetic excerpts                                                                                          | Untrusted input; deterministic simulated analysis; no automatic verification                       |
| New workspace · empty                    | Intentional empty state                                                                                                                                 | Curated workspace editing is not implemented; use AI Research Workspace for local creation         |

This is independent portfolio research, not vendor-authored or endorsed competitive intelligence. The researched project has **40 benchmark fields: 34 supported, six unknown, no established conflicts**. Its 85% completeness is not an accuracy score. The synthetic project retains its separate intentional conflict.

## AI Research Workspace — beginner walkthrough

1. Select **AI Research Workspace · Local simulation** in the project selector or sidebar.
2. Enter a product, its HTTPS website/description, up to three competitors, the target customer and research objective. Website addresses are references only; they are never fetched or treated as collected evidence.
3. Add source titles, exact URLs, excerpts, observation dates, source types and untrusted verification labels, or import the documented JSON format.
4. Inspect source records, then choose **Run simulated analysis**. No model or API runs. With no evidence, outputs remain unknown.
5. Explore seven structured categories, inspect evidence references, and export simulated Markdown or JSON.

Drafts remain in session memory, including when you visit another workspace; refreshing clears them. Adding/removing evidence clears stale output. Full draft restore and persistent project editing are not included. Exports contain supplied text and should be reviewed before sharing.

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

Install **Node.js 24 LTS** from [nodejs.org](https://nodejs.org/) (Node 22.12+ supported). npm is included. Open Terminal or PowerShell, then run:

```sh
git clone https://github.com/ishitasingh-art/competitive-intelligence-engine.git
cd competitive-intelligence-engine
git switch phase-4-ai-engine
npm ci
npm run dev
```

Open **http://localhost:3000**. Keep the terminal open while using the application. Stop with **Ctrl+C**. If you already cloned the repository, run `git fetch origin`, switch to `phase-4-ai-engine`, then run `npm ci` and `npm run dev`.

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

React, TypeScript and Vite produce a static client application. Plain CSS and shared React components provide the interface; Lucide supplies local SVG icons. Zod validates records at load time. Vitest, Playwright and axe-core cover integrity, interaction and configured accessibility checks. No external fonts or trackers are loaded.

```text
src/App.tsx                 Project selection, shell, routes and export
src/components/             Shared UI, evidence and methodology dialogs
src/modules/                Six curated views and the new AIWorkspace workflow
src/components/ai/          Guided project, evidence and simulation interfaces
src/lib/ai/                 Input/output schemas, provider contract, mock and exports
src/data/demo.ts            Original synthetic dataset
src/data/commerce.ts        Curated public-source case study
src/lib/models.ts           Origin-discriminated schemas and integrity checks
src/lib/analysis.ts         Completeness, source search and selected-project report
src/lib/project-context.ts  Synthetic/researched presentation context
scripts/generate-case-study-docs.mjs  Local documentation rendering only
```

Synthetic and researched projects are distinguished by a literal `synthetic` discriminator, with additional requirements for real evidence. Validation checks project/source/claim origin, company ownership, reference integrity, review metadata, HTTPS source form, dates, matching comparison dimensions and battlecard coverage. It does not replace actual human fact checking. Human-verified claims require explicit human review metadata and human-reviewed evidence; none currently exist.

Hash routes work on static hosts without route rewrites. Project selection, local drafts, filters and tabs live in memory; refresh returns to the synthetic project while retaining the module route. Switching projects resets battlecard and evidence-viewer state. There is no browser storage or server persistence.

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

Manual/local JSON evidence ingestion and session-only project creation are available in AI Research Workspace. No automatic collection, real AI calls, API keys, authentication, editable curated datasets, saved research, full draft restore, scheduled monitoring, CSV export or dedicated PDF generator is implemented. Browser print styles apply to the current module. Secrets must never be committed or placed in `VITE_` variables, which are public browser code.

The complete original demo/researched-project regression suite remains in place. Phase 4A adds project/input/import/provider/export checks, prompt-injection literal-text tests, browser workflow checks, and accessibility scans. No dependencies or paid services were added.

## Original toolkit and MIT attribution

MarketLens AI builds on the research methodology and templates of [bonus414/ai-competitor-toolkit](https://github.com/bonus414/ai-competitor-toolkit), originally designed around Claude Code and Playwright MCP.

**MIT License — Copyright (c) 2025 bonus414.** The original [LICENSE](LICENSE), templates, setup guide, examples and four research scripts are preserved. The [original README](docs/UPSTREAM-README.md) is retained exactly. The application and exported reports visibly credit upstream.

Legacy instructions describe the original toolkit, not this application. Legacy scripts may contact websites and create files; they are not invoked by the app or its checks. A nested `scripts/package.json` retains their CommonJS behavior, while the new documentation-rendering script is an ES module. Neither Claude Code nor Playwright MCP is required to explore MarketLens AI.
