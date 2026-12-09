# MarketLens AI development instructions

## Scope and trust

- Phase 4B authorizes implementation of a server-side OpenAI adapter, durable local usage ledger and local browser drafts. Billable API execution remains disabled until explicit owner approval. Tests must mock all OpenAI traffic. No live collection or paid service activation is authorized. Phase 4A added project creation, untrusted evidence and deterministic simulation, preserving both curated projects. Phase 3 added a curated public-source commerce case study while preserving the synthetic demonstration. The user authorized selected public-source research only; no automated scraping, crawling, private systems, or paid APIs. Do not execute real AI API calls, add credentials, activate paid services, scrape or conduct live research without explicit approval.
- All demonstration claims, sources, dates, metrics and recommendations are invented. Label them in the UI and exports. Never label synthetic information as human verified.
- Researched claims must reference source records with an exact URL, retrieval date and supporting excerpt. Vendor assertions are not independently verified facts. Missing evidence is not proof that a feature is absent.
- Keep observations, interpretations, recommendations, conflicts and unknowns distinct. Opportunity hypotheses need assumptions and validation steps.
- Preserve LICENSE and the original copyright notice. Keep upstream attribution in README and the UI.

## Architecture

- React + TypeScript + Vite static app. src/data contains validated demo fixtures; src/lib contains schemas and pure helpers; src/components contains shared UI; src/modules contains the six module views.
- Hash routes support static hosting without rewrite rules. Phase 4B adds a minimal Node local API on loopback port 3002 and a Node built-in SQLite usage ledger. No worker or database service. Browser drafts use localStorage, explicitly unencrypted. Keep server code and keys out of the frontend dependency graph. The simulator and curated workspaces remain usable as a static app.
- Synthetic .example URLs are displayed as identifiers, never as functioning research links.
- Use semantic HTML, visible keyboard focus, accessible dialogs, responsive layouts, and reduced-motion support. Avoid runtime external fonts or trackers.

## Development

- Node.js 24.12+ LTS for server execution and built-in SQLite, npm. Run npm ci, then npm run dev.
- npm run check runs lint, TypeScript, unit tests, and a production build.
- npm run test:e2e runs browser acceptance tests. Install a browser with npx playwright install chromium, or set PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH to an existing compatible Chromium executable.
- Browser test outputs belong in test-results/ (ignored); intermediate scratch assets belong in work/ (ignored).
- Do not run the legacy research scripts for this phase; they create files and contact external sites.
- Keep package-lock.json committed. No credentials or .env files in Git. Do not place secret values in VITE_ variables (they are public).
- Work on phase-4b-live-ai. Preserve phase-4-ai-engine. Do not modify the Phase 2 or Phase 3 branches. Do not merge into main without user review.

- Do not run the live adapter against OpenAI during development. Inject mocked transport in tests. Never reset an initialized usage ledger to bypass caps; crash/uncertain holds must remain until operator reconciliation. Backend binds loopback only and is not an authorized public multi-user service.
