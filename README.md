# MarketLens AI

**From competitive intelligence to actionable GTM strategy.**

A portfolio demonstration of an AI-powered competitive intelligence and product marketing platform for B2B SaaS Product Marketing Managers, Competitive Intelligence Analysts, GTM Strategy teams, and Sales Enablement professionals.

> **Phase 2: Foundation and Demo Experience.** Every company, price, capability, source excerpt, URL, research date, and strategic analysis in the active demo is fictional. No research or AI generation runs in this application. There are no credentials, API calls, paid services, or recurring infrastructure requirements for local use.

## What you can explore

| Module                   | Demo experience                                                                                                |
| ------------------------ | -------------------------------------------------------------------------------------------------------------- |
| Market Overview          | Executive synthesis, competitor cards, evidence coverage, threats, and opportunity hypotheses                  |
| Competitor Benchmarking  | Feature, pricing/packaging, ICP, integration and proof comparison; category and evidence-gap filters           |
| Positioning & Messaging  | Invented headlines, audience and theme comparisons, an illustrative positioning map, messaging opportunities   |
| Opportunity Intelligence | Hypotheses with qualitative confidence, evidence caveats, assumptions, and validation plans                    |
| Sales Battlecards        | Three selectable competitor cards, win/loss considerations, expandable objection handling, discovery questions |
| GTM Recommendations      | Prioritized messaging, content, campaign and enablement experiments with proposed success metrics              |

Shared controls include a searchable evidence viewer, project selector, methodology/trust guide, synthetic Markdown report download, and responsive mobile navigation. Empty projects, invalid routes, loading, and recoverable loading failures have explicit states.

The complete synthetic dataset contains **one product baseline, three competitors, 28 comparison fields, 15 source records, three opportunity hypotheses, three battlecards, and four GTM recommendations**. Four comparison fields are unknown and one is conflicting; 23/28 supported fields gives **82% demo benchmark coverage**, not an accuracy score.

## Run locally: beginner instructions

1. Install **Node.js 24 LTS** from [nodejs.org](https://nodejs.org/). Node 22.12 or newer is supported. npm comes with Node.
2. Open a terminal (Terminal on macOS/Linux, PowerShell on Windows).
3. If you do not already have the repository, run:

   ```sh
   git clone https://github.com/ishitasingh-art/competitive-intelligence-engine.git
   cd competitive-intelligence-engine
   git switch phase-2-foundation
   ```

4. Install the exact dependencies recorded in the lockfile:

   ```sh
   npm ci
   ```

5. Start the development server:

   ```sh
   npm run dev
   ```

6. Open **http://localhost:3000** in your browser. No sign-in or API key is needed. Leave the terminal open while using the app.
7. Stop the server with **Ctrl+C**.

If port 3000 is occupied, run `npm run dev -- --port 3001`, then use the address printed in the terminal. If npm cannot write to its default cache in a restricted development environment, run `npm ci --cache ./work/npm-cache` instead.

To check the production version:

```sh
npm run build
npm run preview
```

`build` produces the static website in `dist/`. `preview` serves that result locally; it is not a production hosting server. Run development and preview servers separately so they do not compete for port 3000.

## Stack and architecture

- **React + TypeScript + Vite:** static client application with hash-based navigation. Direct routes such as `/#/battlecards` work without server rewrite rules.
- **CSS design tokens and reusable React components:** no UI framework or external font requests. Lucide provides local SVG icons.
- **Zod:** runtime validation of synthetic fixtures, source references, source ownership, dates, baseline consistency, and trust states.
- **Vitest:** data integrity and report tests.
- **Playwright + axe-core:** desktop/mobile interaction and automated accessibility checks.

### Changes from the initial proposal

Next.js, Tailwind, SQLite, Drizzle, a backend worker, scraping and an AI SDK are unnecessary for this static phase. Plain CSS avoids another styling dependency. Vite produces deployable files without a server, persistent disk, database, or paid account. This is compatible with static free-tier hosts, subject to each provider’s current terms and limits; **nothing is deployed automatically**.

The original templates informed the product fields and research methodology. The original collector has not been repurposed into a public endpoint. A future live-research phase will require a separate security and cost design and your approval; it must not put secrets in browser code. Any variable prefixed `VITE_` is public, so it must never contain an API key.

```text
src/
  App.tsx                 Workspace shell, routes, project states, export control
  components/             Shared UI, evidence dialog, methodology/trust dialog
  data/demo.ts            Complete fictional commerce dataset
  lib/models.ts           Runtime schemas and evidence integrity validation
  lib/analysis.ts         Completeness, date formatting, search and export helpers
  modules/                Six product-marketing module views
  styles.css              Shared visual system, responsive and print styles
  main.tsx                Application entry and render-error fallback
public/favicon.svg        Local brand asset
tests/                   Unit and browser acceptance tests
docs/                    Architecture, implementation notes, screenshots, upstream README
scripts/                 Preserved upstream research utilities (not used by demo)
```

See [Architecture and trust model](docs/ARCHITECTURE.md) and [Phase 2 completion report](docs/PHASE-2-COMPLETION.md).

## Evidence and trust

The synthetic label applies to **all** displayed and exported data, even where a secondary label says source-backed, vendor claim, interpretation, or recommendation. No records are labelled human-verified. `.example` URLs are reserved mock identifiers and deliberately are not clickable research links. Research dates are fictional snapshot dates, not actual retrieval events.

- Source-backed observations link to supporting mock excerpts; that support is not independent verification.
- Vendor claims retain their attribution.
- Interpretations and recommendations are prewritten synthetic examples, not live model outputs.
- Unknown data does not establish feature absence. Conflicting data remains unresolved.
- Confidence is qualitative with a rationale. Opportunity hypotheses are **not validated demand**.
- Positioning-map coordinates and priority/effort labels are editorial illustrations, not measured scores.
- Suggested experiment metrics are proposed targets, not achieved results.

The project selector includes empty workspaces and a future real-world case study mentioning **Salesforce Commerce Cloud, Shopify Plus, Adobe Commerce, and BigCommerce**. There is no factual dataset, invented research, or placeholder pricing for these companies. Future real records require exact public source URLs, retrieval dates, supporting excerpts, and explicit trust/review status. See the architecture document for the proposed extension boundary.

## Verification

```sh
npm run check
```

This runs linting, TypeScript checks, all unit tests and a production build. Individual commands:

```sh
npm run lint
npm run typecheck
npm test
npm run build
```

For browser checks, install the test browser once, then run:

```sh
npx playwright install chromium
npm run test:e2e
```

On minimal Linux systems, Playwright may report missing browser system libraries. Follow its documented OS setup instructions for your machine. Alternatively, an installed compatible Chromium can be used on Linux/macOS:

```sh
PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH=/usr/bin/chromium npm run test:e2e -- --workers=2
```

In Windows PowerShell, set `$env:PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH` to your Chromium executable path before running `npm run test:e2e`. The default managed-browser command above is the simplest path on a personal computer.

Tests cover navigation, direct routes and refresh, evidence traceability and search, dialog keyboard behavior, filters, battlecard selection, downloads, empty/future workspaces, loading/error recovery, responsive overflow, and automated WCAG A/AA checks. Automated accessibility checks do not replace a full manual audit.

## Current boundaries

- No live scraping, AI generation, authentication, external data APIs, paid services, or public research endpoint.
- Project creation is not implemented. The selector demonstrates populated, empty and future-research states.
- Selections and filters are held in memory. Refresh resets them; the module hash route persists.
- Export is a labelled Markdown download. CSV, designed PDF generation, editable projects, and saved research are later phases.
- Browser print styles are provided; they print the current module, not a paginated multi-module report.
- No unverified factual claims about real competitors appear in the dataset.

## Original toolkit and attribution

MarketLens AI builds on the research methodology and templates of [bonus414/ai-competitor-toolkit](https://github.com/bonus414/ai-competitor-toolkit), originally designed around Claude Code and Playwright MCP. The original README is preserved in [docs/UPSTREAM-README.md](docs/UPSTREAM-README.md); the original `SETUP-GUIDE.md`, research templates, fictional examples, and scripts remain available as legacy material.

Those legacy instructions describe the original toolkit, **not** the MarketLens application. They may contact external websites and create local research files. They are not run by `npm run dev`, `npm run check`, or the application. A nested `scripts/package.json` preserves their original CommonJS behavior while the new application uses ES modules. The legacy scripts require a compatible Playwright installation and browser; they are outside Phase 2 support.

**MIT License — Copyright (c) 2025 bonus414.** The full original [LICENSE](LICENSE) is preserved unchanged. Third-party libraries retain their respective licences. Original acknowledgements for Claude Code and Playwright MCP remain in the upstream README; neither service is required to explore this demo.
