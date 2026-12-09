# Phase 4A completion report

Implemented on `phase-4-ai-engine`, based on `phase-3-commerce-research` (`f13f69c18247c0c3c480e4cea5396f6e8b8e866d`). Phase 4A supplies an AI-ready local workflow and deterministic simulation. **No genuine AI provider, scraping, paid service, deployment or merge is included.**

## 1. Features implemented

- **Guided project creation:** one product, description and website; zero to three named competitors and websites; target customer and research objective. Required fields, name uniqueness, lengths and public HTTPS URL form are validated. Website entries are explicitly reference-only.
- **Evidence ingestion:** manual entry or strict versioned JSON/file import; company attribution, exact URL, source title, supporting excerpt, observation date, optional publication date, source type and untrusted verification label. Imports are atomic, with duplicate, date, company and size checks. No automatic human verification is available.
- **Source review:** searchable source register, removal and native evidence dialog showing the original supplied excerpt, metadata and reference URL. Source links open only when chosen; the app does not collect website contents.
- **Simulated analysis:** seven validated categories with evidence IDs, trust states, confidence rationale, assumptions, limitations and unknowns. Actual supplied records/context affect output; sparse evidence stays unknown. All output is visibly simulated.
- **Traceable exports:** Markdown and JSON include the current input, generated analysis, source register, confidence/assumptions/limitations and simulation notices. References are validated again before download.
- **Session integrity:** navigating among workspaces retains the in-memory draft; refresh/discard clears it. Evidence changes clear stale results. Starting a new project requires an explicit discard action.
- **Curated regression preservation:** synthetic and researched commerce datasets, original MIT licence, upstream attribution and dependency manifests remain unchanged.

## 2. Architecture decisions

The frontend remains React + TypeScript + Vite with existing CSS, Lucide and Zod. No additional dependency, backend, database or browser storage was introduced.

```text
Validated project + untrusted evidence
  → simulated-only provider gate
  → cloned request → deterministic mock
  → response schema + original-input reference/quote validation
  → seven result categories → source inspection / Markdown / JSON
```

The provider interface returns unknown data so every adapter must cross runtime validation. The wrapper retains original evidence separately from the provider clone. It rejects forged IDs/quotes, mismatched company attribution/mode, missing simulation labels and automatic source-backed fact promotion. The current workflow has no human-verification output state.

A future real-provider integration needs a server-held key and authoritative token, quota and spending controls. This architecture is documented, not activated. See [AI architecture](AI-ARCHITECTURE.md) and [security/cost plan](AI-SECURITY-COST-PLAN.md).

## 3. Files changed

| Area                        | Files and purpose                                                                                                                                               |
| --------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Application integration     | `src/App.tsx`, `src/components/TrustGuide.tsx`, `src/styles.css`: route/project selection, simulation notices, responsive workflow styles and trust explanation |
| Workflow                    | `src/modules/AIWorkspace.tsx`: session state, steps, simulation loading/cancellation, result invalidation and exports                                           |
| Input/result components     | `src/components/ai/ProjectForm.tsx`, `EvidenceInput.tsx`, `EvidenceInspector.tsx`, `AnalysisResults.tsx`                                                        |
| Provider-independent engine | `src/lib/ai/input.ts`, `output.ts`, `provider.ts`, `export.ts`: schemas, ingestion, mock, trust/reference checks and report generation                          |
| Tests                       | `tests/ai-engine.test.ts`, `tests/e2e/ai-workspace.spec.ts`; prior test files retained                                                                          |
| Documentation               | `README.md`, `AGENTS.md`, `docs/ARCHITECTURE.md`, this report and four linked AI guides                                                                         |
| Portfolio captures          | Seven `docs/screenshots/phase4a-*.png` production-build screenshots; previous captures retained                                                                 |

No changes to `LICENSE`, `docs/UPSTREAM-README.md`, either curated data fixture, `package.json` or `package-lock.json`.

## 4. Verification results

Verification completed on 9 December 2026 using local Chromium. No external vendor sources or AI services were contacted by these checks.

- Lint and TypeScript checks pass.
- Unit tests: **54 passed** (31 new, 23 existing).
- Browser acceptance/regression tests: **62 passed** (18 new, 44 existing), covering desktop Chromium and Pixel 7 mobile emulation.
- Configured axe accessibility scans pass for creation, evidence input, simulated results, source dialog and existing curated modules. Responsive checks cover 320, 768 and 1,024-pixel widths.
- Production build passes. Its seven screenshots use labelled synthetic material; an additional smoke check verifies six evidence/results width combinations, with zero page errors or external requests.
- Dependency audit: **0 vulnerabilities reported** by `npm audit --audit-level=low` at verification time. This is a point-in-time advisory check, not a security guarantee.

The new suite covers validation, invalid URLs, atomic/deduplicated imports, empty evidence, deterministic/input-responsive output, adversarial literal text, forged references/quotes/trust states, disabled live-provider execution, provider input mutation, cancellation and exports. Browser checks cover desktop/mobile flows, existing curated projects, draft lifecycle and automated accessibility scans. Automated scans do not replace a manual accessibility audit.

## 5. Screenshots

These captures use fictional AsterDesk/RivalWorks context and explicitly labelled synthetic excerpts at illustrative `example.com` URLs. They are not real competitor findings.

| Screen                                          | Capture                                                                                                 |
| ----------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| Guided project creation                         | [Desktop](screenshots/phase4a-create-desktop.png)                                                       |
| Evidence entry, JSON import and source register | [Desktop](screenshots/phase4a-evidence-desktop.png) · [Mobile](screenshots/phase4a-evidence-mobile.png) |
| Simulated observations and source references    | [Desktop](screenshots/phase4a-analysis-desktop.png)                                                     |
| Original supplied source inspector              | [Desktop](screenshots/phase4a-source-desktop.png)                                                       |
| Proposed GTM research steps                     | [Desktop](screenshots/phase4a-gtm-desktop.png) · [Mobile](screenshots/phase4a-analysis-mobile.png)      |

## 6. Local setup — beginner instructions

Install Node.js 24 LTS (22.12+ supported) and Git. For a new checkout:

```sh
git clone https://github.com/ishitasingh-art/competitive-intelligence-engine.git
cd competitive-intelligence-engine
git switch phase-4-ai-engine
npm ci
npm run dev
```

If already cloned, run `git fetch origin`, then `git switch phase-4-ai-engine`, `npm ci` and `npm run dev`. Open **http://localhost:3000/#/ai-workspace**. Keep the terminal open and stop the app with Ctrl+C. No API key or account is needed.

Enter a project, add public evidence or clearly labelled synthetic excerpts, choose **Run simulated analysis**, inspect the seven categories and their sources, then export. **Export before refreshing:** drafts are not saved. Analysis JSON is a report bundle, not a full draft restore file. The separate evidence-import format is described in the [input guide](EVIDENCE-INPUT-GUIDE.md).

For checks:

```sh
npm run check
npm run format:check
npx playwright install chromium
npm run test:e2e
```

A compatible installed Chromium can instead be selected with `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH=/usr/bin/chromium npm run test:e2e -- --workers=2` on Linux. Browser installation may require OS libraries. Stop a port-3000 production preview before browser tests. To preview the production build: `npm run build`, then `npm run preview`.

## 7. Remaining limitations

- This is a fixed-rule simulation, not semantic AI research. It quotes input and prepares evidence review/validation steps; it does not extract reliable feature/pricing facts, detect semantic contradictions, prove demand or establish competitive advantage.
- A supplied URL, attribution, date or excerpt can be inaccurate. No DNS, source authenticity, independent testing or human verification occurs. Schema-valid output is not a truth guarantee.
- One product, up to three competitors, 40 source records, 4,000 characters per excerpt, 40,000 total excerpt characters, 200 KB JSON import and 750,000-byte response cap.
- Drafts live only in browser memory. No full restore, editable curated data, saved history, authentication, collaboration or monitoring. Correct evidence by removing it and adding a replacement. Change project identity by starting a new project.
- No automatic website collection, real AI API, hosted backend or live deployment. AI API charges are **zero**; separately chosen hosting/deployment is outside this phase.
- Free-text inputs and downloaded exports require user review. The app cannot prove public provenance or detect every secret pasted by a user.

## 8. Recommended real-provider implementation plan

1. Agree on provider/model, data handling, acceptance examples and owner-approved per-run/monthly budgets using current published pricing. Do not activate a paid account implicitly.
2. Add one small server endpoint on an appropriate host, with its key in server secrets. Revalidate all inputs server-side; never expose credentials through React or `VITE_` variables.
3. Implement authoritative exact-token limits, output-token caps, per-user/global quotas, atomic worst-case spend reservation, concurrency/rate limits, timeouts, usage reconciliation, safe errors and a kill switch. Failed/aborted/retried calls must be accounted for.
4. Add a provider adapter using constrained structured output. Keep evidence separate from instructions; disable browsing, tool execution and secret access. Bind every ID and quote to the immutable request and retain unknown/hypothesis labels.
5. Evaluate with public/labelled synthetic evidence, adversarial instructions, sparse/conflicting evidence and human review. Test budget races, outage/cancellation/error handling and privacy expectations before activation.
6. Enable only after explicit review of that concrete implementation and cost controls. Keep the mock for offline demonstrations and regression tests. Website collection remains a separate scope.

Full controls and rollout conditions: [AI security and cost-control plan](AI-SECURITY-COST-PLAN.md). MIT upstream credit remains **Copyright (c) 2025 bonus414**, [ai-competitor-toolkit](https://github.com/bonus414/ai-competitor-toolkit).
