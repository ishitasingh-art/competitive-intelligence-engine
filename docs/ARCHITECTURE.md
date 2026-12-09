# MarketLens architecture — Phases 2, 3 and 4A

> Historical Phase 4A baseline. Phase 4B adds a disabled real-provider backend and browser draft persistence; see [current architecture](LIVE-AI-ARCHITECTURE.md) and [configuration](API-CONFIGURATION.md).

Phase 4A adds a local, session-only AI Research Workspace with strict project/evidence ingestion and a deterministic mock provider. It preserves the two curated datasets described below. See [AI architecture](AI-ARCHITECTURE.md), [input guide](EVIDENCE-INPUT-GUIDE.md) and [security/cost plan](AI-SECURITY-COST-PLAN.md). No real AI provider or backend has been activated.

React + TypeScript + Vite render a static portfolio workspace. No server-side application, database, worker, authentication, API secret, external AI integration, tracking or live collection exists. Vite’s server is a local development/preview tool; eventual hosting serves `dist/` static files.

## Project boundaries

`Project` is an origin-discriminated union of `DemoProject` (`synthetic: true`) and `ResearchedProject` (`synthetic: false`). Shared company, claim, battlecard, opportunity and recommendation concepts drive both. A baseline product is a company-shaped record with `role: baseline`.

The original demo fixture remains unchanged. The new commerce fixture contains curated source excerpts and dated claims. Shared schemas enforce consistent comparison dimensions, unique records, baseline and battlecard coverage, source ownership and reference integrity. Synthetic flags must match throughout each project. Research needs additional metadata, HTTPS public-source form, company attribution, claim support, limitations, source type and explicit verification state. No source is labelled human-verified by default; human verification requires review metadata and corresponding reviewed evidence. The validator cannot prove the truthfulness of supplied review metadata.

`source-reviewed` means the coding assistant reviewed the text. It does not mean a human reviewed it, that a configured product was tested, or that vendor outcomes are independently established. “Supported” counts adequate source support within the selected material, not independent truth.

## UI and navigation

A project selector chooses which local dataset supplies all six modules, evidence inspection and export. A lightweight context supplies origin-sensitive source labels. Module data remains an explicit prop; there is no backend state or third-party state library. Battlecard and evidence-viewer components reset when project IDs change to prevent stale selections leaking across origins.

Hash routes support direct static-host links without rewrite rules. The module route persists through refresh; project selection and filters do not. Desktop navigation persists in a sidebar, with a mobile drawer. Modal dialogs handle focus, Escape and scrollable evidence details. The comparison table contains its own horizontal scroll region. Shared CSS supplies responsive, focus, contrast, reduced-motion and print rules.

Imported local data is validated at load time. Loading/import errors and unexpected render errors have explicit recovery states. Empty projects do not fabricate records.

## Sources, exports and documentation

Real source URLs are public links with a new-tab indicator; mock `.example` demo URLs are plain identifiers. Source retrieval does not occur in the app. Excerpts are React text, not raw HTML.

`projectReport` emits origin-aware Markdown containing all six modules, field trust states, references, methodology, source metadata, research limitations and attribution. A local Blob implements download without a service. The `demoReport` name remains as a backward-compatible alias.

`scripts/generate-case-study-docs.mjs` loads the local validated fixture using Vite’s module loader and renders the source register and full report. It does not discover or fetch websites. Research scratch pages stay in ignored `work/`; only selected short excerpts are distributed.

## Interpretation and future changes

Coverage is supported fields / total fields: 23/28 (82%) for the synthetic project; 34/40 (85%) for researched commerce. Unknowns and conflicts are excluded from the numerator. Map coordinates, confidence, priority and effort remain editorial interpretations with visible methodology and rationales.

Phase 3 research methodology, evidence caveats and future review requirements are documented in [COMMERCE-RESEARCH-METHODOLOGY.md](COMMERCE-RESEARCH-METHODOLOGY.md). The public case study is static and finite, not a complete vendor documentation search.

A later live-research phase would require separate authorization and a design for URL-fetch security, protected API credentials, usage/spending limits and stale/conflicting evidence. It is unnecessary for curated public case studies and has not been implemented.
