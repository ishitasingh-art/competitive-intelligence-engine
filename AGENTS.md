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
- Work on phase-5-portfolio-launch. Preserve phase-4c-ai-evaluation, phase-4b-live-ai and phase-4-ai-engine. Do not modify the Phase 2 or Phase 3 branches. Do not merge into main without user review.

- Do not run the live adapter against OpenAI during development. Inject mocked transport in tests. Never reset an initialized usage ledger to bypass caps; crash/uncertain holds must remain until operator reconciliation. Backend binds loopback only and is not an authorized public multi-user service.

## Phase 4C evaluation

- Build an offline evaluation framework only. Never execute the real adapter, use credits, activate billing or change spend limits for this phase. All fixtures are labelled synthetic. Scenario expectations/answer keys must not be included in a future model request.
- Evaluation scripts must not load .env, initialize/reset a ledger or call the network. Structural citation passes are not human quality scores or release approval. Preserve the mock’s limitations rather than disguising simulator output as AI evaluation.
- Put generated candidates, evaluation reports and worksheets in ignored work/evaluation/. Run npm run eval:validate and npm run eval:prepare; npm run eval:mock intentionally exits 1 on the known Scenario C conflict-detection gap.

## Phase 5 static portfolio

- Publish only verified dist/ from npm run build:pages. GitHub Pages base is /competitive-intelligence-engine/. Pages mode replaces the live client with a no-network stub and restricts restored/imported drafts to simulation. Never publish server/, .env, usage ledgers, evaluation outputs or work/.
- Keep the optional local backend and its spending limits unchanged. No live AI or paid service activation. No merge into main without approval. The Pages workflow may deploy the launch branch after the owner enables Pages and any environment branch rules allow it. Do not auto-enable repository settings.
- Run existing checks/browser tests plus npm run build:pages and npm run test:pages for the built subdirectory artifact. Verify the Actions run and public URL before claiming deployment success; otherwise report setup/blockers precisely.

## v1.0.0 release authorization

- The owner reviewed the deployed application and explicitly approved merging the reviewed launch branch into main after successful final checks, publishing v1.0.0, and updating repository presentation. This supersedes the earlier phase-specific no-merge gate for this release only. Preserve all earlier branches, original commits, MIT licence and attribution. Future work should use a new feature branch from main. Live AI, paid execution and public backend deployment remain unauthorized.

## Phase 6B.1 authorization

- Owner approved Concept A / Fieldnote with purposeful exploration for the Intelligence Briefing, Evidence Explorer and shared foundations only. Work on `phase-6b1-editorial-briefing`. Keep Phase 6A research and prior branches. No merge or deployment is authorized. No new dependencies, analytical scores/data, live AI, external services or backend exposure. Preserve routes, validators, unknown/conflict states, exports and local drafts. Later landscape/Messaging DNA, reading/presentation, strategy workspace and report builder work is not included. Add meaningful interaction tests, run all relevant existing suites, and document before/after visual and bundle observations separately from human usability validation.

## Phase 6B.2 authorization

- Phase 6B.1 is approved as the foundation. Build Interactive Competitive Landscape, connected company selection and Messaging DNA, and an Evidence Gap Explorer on `phase-6b2-interactive-intelligence` from `phase-6b1-editorial-briefing`. Reuse the evidence dock and citation index. Preserve all data/coordinates, models, calculations, validators, privacy/export/draft behavior, provider restrictions, existing tests and deployment settings. No new numerical analysis, invented research, heavy libraries, paid/live AI, merge, deployment or Phase 6B.3. Add interaction/accessibility coverage, desktop/tablet/phone captures and an honest comparison with the Phase 6B.1 artifact/timing baseline, investigate regressions, then push this review branch.

## Phase 6B.3 authorization

- Phase 6B.2 is approved. Branch `phase-6b3-strategic-storytelling` directly from `b9a5cf4`. Implement Opportunity Stories, GTM Action Studio, shared evidence-led narrative components and optional reading mode within the existing opportunities/recommendations routes. Preserve data, models, validators, source text/IDs, confidence and priorities, analytics, exports, drafts/privacy, provider restrictions, deployment settings and existing tests. Never infer missing audience/impact/confidence fields or causal links from shared citations. Add meaningful tests, responsive captures, paired Phase 6B.2 performance measurements and preservation/review docs, then push only this feature branch. No merge, deployment, paid/live AI, presentation mode, new analytics or dedicated Strategy Workspace/Report Builder.

## Phase 6B.4 authorization

- Phase 6B.3 is functionally accepted. Refine all seven routes on `phase-6b4-experience-refinement` from `4808fe8`, retaining purpose-specific layouts. Profile the existing artifact before performance edits; address the loading-footer CLS and sticky-toolbar overlap, review native 200%/400% browser zoom, improve Battlecards/AI Workspace and shared consistency, add regression tests and capture before/after desktop/tablet/phone states. Preserve data, schemas, calculations, priority/confidence, original tests, source excerpts, privacy/exports/drafts, provider restrictions, dependencies and deployment settings. No merge, deployment, paid/live AI, Presentation Mode or new analytics. Prepare a review branch and an honest Phase 6C readiness assessment with manual-testing limits.

## Phase 6C authorization

- Phase 6B.4 is approved. Build optional Cinematic Intelligence Presentation on `phase-6c-cinematic-presentation` directly from `0ae761d`. Six user-controlled chapters reuse existing curated records, landscape/Messaging DNA and evidence inspection. Preserve all original routes, analytical data/models/calculations/classifications, metadata/excerpts/IDs, exports/drafts/privacy/provider settings and deployment configuration. No added dependencies, paid/live AI, new analytics, slide editing, sharing, merge or deployment. Keep workspace context reversible, add meaningful tests, run the entire final unit/browser suites and Pages checks, compare against the frozen Phase 6B.4 artifact, capture desktop/tablet/mobile and report measured limitations.

## Phase 7 release readiness

- Phase 6C is engineering-complete. Audit and prepare release readiness on `phase-7-release-readiness` directly from `0f3e7a8`. Validate the entire journey, available Chromium/Firefox/WebKit compatibility, keyboard/zoom/motion/dialogs, performance, research/exports/drafts/privacy/provider restrictions and the complete final suite. Fix demonstrable defects only; no redesign, major analytics, dependencies or live/paid services. Compare the intended Phase 6 scope with main, prepare accurate portfolio disclosures, a real-user usability protocol with no invented outcomes, risk register, deployment/rollback checklist and evidence-based go/no-go. No merge, release tag or deployment without separate owner approval.

## Phase 7B final validation

- Work on `phase-7b-final-validation` directly from accepted `87520f9`. Investigate Firefox scan crashes with controlled baseline/minimal cases; safely assess WebKit availability; trace mobile evidence/cold presentation performance before any optimization. Do not suppress rules/browser protections, weaken tests, alter dependencies, research records/outputs/calculations/exports/drafts/privacy/providers/deployment or activate paid/live AI. Label analytical assessment AI-assisted and propose improvements for separate approval only. Retain raw successes/failures, add targeted regression checks for verified changes, run complete existing suites after implementation changes, document under docs/phase7b and push only this branch. No merge or deployment without approval.

## Phase 7C evidence corrections

- Branch `phase-7c-evidence-integrity` from accepted `01c3f4b`. Investigate only Shopify quantity rules, Adobe integration starter kits and Shopify pricing/terms paraphrase. Targeted read-only original-source inspection is authorized; prefer minimal wording narrowing against retained evidence. Preserve original records/IDs/references, metadata, calculations, priorities/confidence, coordinates, experiment structures, unrelated cards, workflows, exports implementation, simulation/privacy/providers/deployment. Report legitimate export content differences explicitly. Add focused reference/wording tests and a limited semantic-review checklist; keep original test expectations except necessary approved content exceptions. Run required complete suites, document under docs/phase7c and push only this review branch. No broad refresh, merge, deployment or paid/live AI.
