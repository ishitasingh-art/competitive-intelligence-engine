# Phase 5 completion report — portfolio launch preparation

Implemented on **`phase-5-portfolio-launch`** from Phase 4C commit `a58234bf512dd342c537b30bb5ccc9a43e121071`. No merge into main, paid service, real AI activation or backend deployment is included.

## 1. Implementation summary

- Dedicated Vite **Pages mode** sets `/competitive-intelligence-engine/` as the asset base. Existing hash routes work under the repository subdirectory without rewrite rules.
- Public AI workflow is **simulation only**. A build-time module alias replaces the live client with no-network functions. Live AI selection is disabled. Restored/imported AI-mode drafts retain project/evidence but switch to simulation and clear model-generated results; existing simulation drafts still restore normally.
- All six PMM modules, separate synthetic/researched projects, evidence viewer, local draft controls and Markdown/JSON exports remain available. The optional disabled local backend and evaluation source remain in Git for transparency, outside the deployed artifact.
- Artifact verification allows only the built HTML/favicon/assets and checks project-prefixed asset paths. It rejects API endpoint/client/server/credential markers and unexpected files. No server, environment file, ledger, source map, scratch research or evaluation output is uploaded.
- README now leads with the PMM problem, target users, module decisions, research/trust boundaries, screenshots, demo link/status and attribution. A concise [portfolio case study](PORTFOLIO-CASE-STUDY.md) emphasizes strategy, choices, methodology, positioning and proposed GTM work.
- Official GitHub Actions verify the application and upload/deploy **`dist/` only**. Pages enablement remains an owner settings step; no branch was merged and no settings were silently changed.

## 2. Files changed

| Area                  | Files/purpose                                                                                                                                                                                                                                 |
| --------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Build policy          | `config/deployment.ts`, `vite.config.ts`, `index.html`, `package.json`, `tsconfig.json`                                                                                                                                                       |
| Public boundary       | `src/lib/deployment.ts`, `src/lib/ai/public-client.ts`, `public-draft.ts`; targeted mode/trust copy in App, AIWorkspace, AnalysisMode, EvidenceInput and TrustGuide; evidence/badge contrast and fully opaque dialog text in `src/styles.css` |
| Artifact verification | `scripts/verify-pages.mjs`                                                                                                                                                                                                                    |
| Deployment automation | `.github/workflows/pages.yml`                                                                                                                                                                                                                 |
| Tests                 | `tests/pages.spec.test.ts`, `tests/pages/portfolio.spec.ts`, `playwright.pages.config.ts`; separate browser artifact directories in `playwright.config.ts`                                                                                    |
| Documentation         | README, AGENTS, `PORTFOLIO-CASE-STUDY.md`, `DEPLOYMENT.md`, this completion report                                                                                                                                                            |
| Captures              | New `docs/screenshots/phase5-*.png` static-build screenshots; prior phase captures retained                                                                                                                                                   |

Original MIT LICENSE, upstream README, both curated datasets, dependency versions/lockfile, optional backend, spending limits and disabled environment template are unchanged.

## 3. Verification results

Local verification completed on 9 December 2026: **152 unit tests, 78 existing browser tests and 10 new Pages browser tests pass** (88 browser cases total). Lint, TypeScript, formatting, ordinary production build, Pages build and static artifact verification pass. The initial parallel browser runs exposed a shared trace-output folder; separate local/Pages artifact directories fixed that runner issue, and the full 78-case clean rerun passed.

The first GitHub run found transient dialog-fade contrast failures not seen with the local browser. The fix removes text opacity fading and darkens low-margin evidence/amber labels; four targeted local accessibility scenarios passed. GitHub then reran all 152 unit tests and all 88 browser cases successfully in the build job. No accessibility assertion was removed or weakened.

The Pages artifact contains six allowlisted static files. Three production screenshots were captured with zero page errors or external/API requests. Existing application checks and the dedicated Pages suite cover:

- Project-prefixed scripts/styles/favicon and real built asset loading.
- All six direct module hashes, navigation, refresh and project switching.
- Researched evidence/source references and curated Markdown export.
- Simulation, local refresh restoration, evidence inspection and Markdown/JSON/complete-draft downloads.
- Imported/restored AI drafts cannot activate public AI or retain model output as simulated content.
- Desktop/mobile layouts and 320/768/1,024-pixel widths; configured axe accessibility scans.
- No API/backend or external network requests during the public acceptance flows.
- Public artifact allowlist and targeted secret/server/API marker checks.

Tests never make real OpenAI requests. Automated scans do not establish a full manual accessibility/security audit or factual accuracy. The unchanged genuine adapter is not live-validated.

## 4. Deployment configuration

Expected URL: **https://ishitasingh-art.github.io/competitive-intelligence-engine/**.

Node 24 + `npm ci` + lint/typecheck/unit/format/offline fixture checks + desktop/mobile regressions + `npm run build:pages` + public static acceptance checks. Official Pages artifact/configuration/deployment actions use GitHub's built-in token/OIDC, not user API credentials. Upload path is `dist`; deploy job requires successful build and is skipped for pull requests.

The workflow runs on launch-branch/main pushes and supports manual dispatch. It does not merge. A public repository and standard hosted Pages/Actions are compatible with free usage subject to GitHub terms/limits. No plan, domain or paid runner is purchased. Public build has no backend dependency.

## 5. GitHub Actions workflow status

Verified [Actions run #2](https://github.com/ishitasingh-art/competitive-intelligence-engine/actions/runs/48365169587) for application commit **`cf5be585137ad1be990bedd8086e7434e2387fb3`**:

| Job    | Actual result                                                                                                                                                                                          |
| ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Build  | **Success**: installation, lint, TypeScript, 152 unit tests, formatting, fixture validation, 78 original browser cases, Pages build/artifact scan, ten public browser cases and static artifact upload |
| Deploy | **Failed at Configure existing Pages site**: `Get Pages site failed` / `Not Found`; the actual deploy step was skipped                                                                                 |

GitHub still reports **`has_pages:false`**. The public URL was checked after this run and still returned **HTTP 404**. Pages settings were not changed automatically. The workflow's build and tests are verified; publication is blocked by repository setup.

The initial run #1 exposed the dialog contrast issue; the code fix in run #2 passed the complete build gate. Follow-up report/screenshot changes are documentation-only and do not alter the verified application artifact or start another deployment (per workflow path filters).

## 6. Actual live URL

**Not live: HTTP 404 after the failed deployment configuration step.** The URL above is the intended destination, not an actual deployed demo. Enable Pages, re-run deployment and verify the public site/asset responses before reporting success.

## 7. Manual setup, if required

Repository owner/admin:

1. Open **Settings → Pages → Build and deployment → Source: GitHub Actions**.
2. Confirm Actions/official actions are permitted under **Settings → Actions → General**.
3. Under **Settings → Environments → github-pages**, allow the reviewed launch branch and main if deployment branch rules restrict them; complete any required owner approval.
4. Re-run the failed Phase 5 workflow jobs from Actions after fixing settings. If artifacts have expired, re-run all jobs. The workflow need not be merged just to run from a push.
5. Verify build and deploy jobs both succeed, then open the public URL and module links.

Full beginner setup, troubleshooting, rollback and safety details: [DEPLOYMENT.md](DEPLOYMENT.md). No OpenAI secret is required or appropriate for Pages.

## 8. Portfolio documentation and screenshots

- [PMM portfolio case study](PORTFOLIO-CASE-STUDY.md)
- [README/demo tour](../README.md)
- [Deployment guide](DEPLOYMENT.md)
- [Commerce source register](COMMERCE-SOURCE-REGISTER.md), [research methodology](COMMERCE-RESEARCH-METHODOLOGY.md), [positioning](COMMERCE-POSITIONING-METHODOLOGY.md), [GTM rationale](COMMERCE-GTM-RATIONALE.md)
- [Offline AI evaluation framework](../evaluation/README.md)
- [Public free simulation — desktop](screenshots/phase5-simulation-desktop.png)
- [Public free simulation — mobile](screenshots/phase5-simulation-mobile.png)
- [Public source inspector](screenshots/phase5-source-desktop.png)

The new captures use explicitly labelled synthetic evidence, not real AI output. Existing researched commerce screenshots remain in the README and repository; they show a curated snapshot, not live research.

## 9. Outstanding limitations

**Required owner action:** enable **Settings → Pages → Source: GitHub Actions**, then re-run the failed deployment job in run #2 (re-run all jobs if the artifact is unavailable). Check the `github-pages` environment allows the launch branch and complete any required approval. Until deployment and the public page are verified, publication remains blocked. No merge into main is authorized.

Research is a finite snapshot of vendor material, not independently verified performance. Strategy and metrics are proposed hypotheses/learning goals. The free simulator uses fixed rules and does not infer semantic truth or detect all contradictions. Real AI quality remains untested; the public site cannot run it.

Browser storage is unencrypted, origin-scoped and limited to one current draft; exports/downloads are additional copies. Do not enter confidential material or credentials. The optional source-only backend is not an authenticated public service and is not part of this deployment. Artifact scans/tests reduce accidental exposure but are not an absolute secret/privacy guarantee.

Original attribution remains **MIT — Copyright (c) 2025 bonus414**, [ai-competitor-toolkit](https://github.com/bonus414/ai-competitor-toolkit). The project additions are distinguished in the README and portfolio case study.
