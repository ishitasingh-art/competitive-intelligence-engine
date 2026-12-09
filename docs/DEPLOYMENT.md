# GitHub Pages deployment — free static portfolio

Repository: [ishitasingh-art/competitive-intelligence-engine](https://github.com/ishitasingh-art/competitive-intelligence-engine).

Intended URL: **https://ishitasingh-art.github.io/competitive-intelligence-engine/**.

**Verified status, 9 December 2026:** [Actions run #2](https://github.com/ishitasingh-art/competitive-intelligence-engine/actions/runs/48365169587) succeeded after repository Pages setup. The public URL returns HTTP 200. The [completion report](PHASE-5-COMPLETION.md) records the earlier launch attempt; the runtime maintenance review below covers the subsequent action updates.

## What is published

Only verified **`dist/`** from `npm run build:pages` is uploaded. It contains HTML, local JS/CSS assets and the favicon. The artifact allowlist rejects source code, environment files, server code, ledgers, research scratch, reports, maps and unexpected extra files. A marker scan rejects API endpoint/client, server prompt and credential patterns; this is a targeted check, not a complete secret scanner.

Pages mode sets Vite base **`/competitive-intelligence-engine/`**. Hash routes keep navigation client-side, so a direct link such as `.../competitive-intelligence-engine/#/battlecards` needs no server rewrite. Refresh downloads the same index. Curated project selection resets to the synthetic project on refresh; the module hash remains. Local AI drafts restore in the same browser/origin when storage is available. For the researched case, select it in the project selector after opening a module.

The public build replaces the live API client with no-network functions, removes the development proxy and disables the AI option. Imported/restored AI-mode drafts retain context/evidence but open in simulation, clearing model-generated results. No backend, OpenAI credential, public AI endpoint or paid request is deployed. The optional local backend source and evaluation framework stay in the repository, outside `dist/`.

## Local verification before publishing

Use Node.js **24.12+**, npm and this branch:

```sh
git fetch origin
git switch phase-5-portfolio-launch
npm ci
npm run check
npm run format:check
npx playwright install chromium
npm run test:e2e
npm run build:pages
npm run test:pages -- --workers=2
npm run preview:pages
```

Open **http://localhost:3001/competitive-intelligence-engine/**. Stop with Ctrl+C. An installed Chromium can be selected with `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH=/usr/bin/chromium` on Linux. Install OS libraries if Playwright reports they are missing.

Run ordinary `check`/build first, then **build:pages last**: both builds write `dist/`, so do not run them simultaneously or deploy an ordinary build. `build:pages` runs the production compiler/build in `pages` mode and the artifact verifier. `test:pages` requires that build and starts a Pages-mode preview on port 3001; stop any existing preview before testing. It does not start the backend.

The ordinary local `npm run dev` workflow still supports the previously implemented optional API integration; its real execution remains disabled by default. It is not the public deployment configuration. A normal `npm run build` is not the artifact to upload to Pages.

## Workflow

[`.github/workflows/pages.yml`](../.github/workflows/pages.yml) runs on pushes to `phase-5-portfolio-launch` and `main`, plus pull requests targeting `main` and manual dispatch. Documentation-only pushes affecting `docs/**`, README or AGENTS are skipped; they do not change the deployed artifact. Pull-request checks still run. It never merges a branch. The launch branch may deploy before a merge if repository/environment settings allow it.

Build job:

1. Official checkout/setup-node actions; Node 24; `npm ci`.
2. Lint, TypeScript, all unit tests, formatting and offline fixture validation.
3. Playwright Chromium installation and the existing desktop/mobile regression suite.
4. `npm run build:pages` including artifact verification, then desktop/mobile checks against the built subdirectory app.
5. Official `actions/upload-pages-artifact`, **path `dist` only**.

Deploy job depends on successful build, does not run for pull requests, and uses official `actions/configure-pages@v6.0.0` and `actions/deploy-pages@v5`. Permissions are limited to read contents for build and `pages:write`/`id-token:write` for deployment. GitHub's built-in workflow token/OIDC is used; no user API secret or OpenAI key is required. Production deployments serialize and are not cancelled mid-deploy. Public repository Pages and standard hosted Actions are compatible with free usage, subject to GitHub limits/terms; no plan, domain or paid feature is purchased.

The workflow deliberately uses **`enablement:false`**: it does not automatically change repository Pages settings. If Pages is missing, deployment can fail after all build/tests pass. Repository policy, environment approval or missing workflow permission can also block it; inspect the actual Actions logs.

## Beginner steps to enable Pages

The repository owner/admin should do the following if required:

1. Open the repository → **Settings → Pages**.
2. Under **Build and deployment**, choose **Source: GitHub Actions**. Do not choose a branch folder or upload the repository root. No custom domain is required.
3. Open **Settings → Actions → General**. Ensure Actions and the official actions used by this workflow are permitted by repository/organization policy. No OpenAI/API secret is needed.
4. Open **Settings → Environments → github-pages** if that environment exists. Check deployment branch/tag rules. If restricted, permit **`phase-5-portfolio-launch`** and **`main`** for the reviewed deployment, or retain the owner's chosen policy and report the resulting block. Required-reviewer approval may also need the owner. Do not weaken unrelated protections.
5. Open **Actions → Portfolio checks and GitHub Pages**. Select the Phase 5 push run; after fixing settings, use **Re-run failed jobs** (or re-run all if no artifact remains). The workflow can run from a pushed branch without merging.
6. If a manual **Run workflow** button is absent, the workflow may not yet exist on the default branch. Use the existing push run/re-run path or push a reviewed non-documentation-only commit on the launch branch; do not merge just to make the button appear without approval.
7. Wait for both **build** and **deploy** jobs to finish successfully. Open the deployment URL shown by the `github-pages` environment or job output.
8. Verify the public page, an asset response and `#/overview`, `#/benchmarking`, `#/positioning`, `#/opportunities`, `#/battlecards`, `#/recommendations` and `#/ai-workspace`. Test project switching, evidence, simulation/draft restoration and downloads. Only then call it deployed.

If a Git push rejects workflow-file changes for missing `workflows` permission, the owner must grant the relevant GitHub connection permission or push the reviewed workflow themselves. A local commit is not a successful push. If Pages settings cannot be changed through this connection, the manual settings steps above remain required.

## Update, rollback and safety

A reviewed commit pushed to an allowed deployment branch rebuilds and deploys only after checks pass. Never merge into main without user approval. After approval, main pushes follow the same workflow and base path. To roll back, redeploy a reviewed previously verified static commit through the same checks rather than uploading scratch/source folders. Do not reset a usage ledger or enable the optional backend as part of static deployment.

No tracking, remote fonts or runtime research collection is included. Browser localStorage is not encrypted/private storage; public or labelled synthetic evidence only. It is scoped to the origin, not this app's path, so other code on the same GitHub Pages origin may access it. Do not enter confidential data or credentials. Exports/downloads are additional copies. Clearing browser data deletes the saved draft; changing from localhost to the public site does not migrate it automatically.

The artifact scan and tests reduce deployment mistakes; they do not establish factual accuracy or a full manual security/accessibility audit. Genuine AI has not been validated. The [evaluation framework](../evaluation/README.md) and [portfolio case study](PORTFOLIO-CASE-STUDY.md) document the intended boundaries.

## Action runtime maintenance — 9 December 2026

Official stable release and tagged `action.yml` metadata were checked for every action in this workflow. Action runtimes are separate from the Node version installed for application commands.

| Workflow action                 | Runtime review                                                                                                                                                                 | Decision           |
| ------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------ |
| `actions/configure-pages`       | Stable [v6.0.0](https://github.com/actions/configure-pages/releases/tag/v6.0.0) declares `node24`                                                                              | Update v5 → v6.0.0 |
| `actions/upload-pages-artifact` | v3 invokes Node 20 `upload-artifact@v4`; stable [v5.0.0](https://github.com/actions/upload-pages-artifact/releases/tag/v5.0.0) invokes pinned Node 24 `upload-artifact@v7.0.0` | Update v3 → v5.0.0 |
| `actions/checkout@v7`           | Official tagged metadata declares `node24`; latest stable v7.0.1 remains in the existing major                                                                                 | Keep               |
| `actions/setup-node@v7`         | Official tagged metadata declares `node24`; latest stable v7.2.0 remains in the existing major                                                                                 | Keep               |
| `actions/deploy-pages@v5`       | Official tagged metadata declares `node24`; latest stable v5.0.1 remains in the existing major                                                                                 | Keep               |

The updated actions retain the used inputs: `enablement:false` and `path:dist`. Artifact name (`github-pages`) and one-day retention defaults are unchanged. The v5 uploader excludes hidden files by default; the verified six-file static artifact contains no hidden files, so published contents are unchanged. Workflow triggers, permissions/OIDC, environment, concurrency, verification commands, Pages base path, backend exclusion and simulation-only controls are unchanged. No runtime override or unsupported workaround is used. The hosted `ubuntu-latest` runner supports the Node 24 action runtime.

Official metadata: [configure v6.0.0](https://github.com/actions/configure-pages/blob/v6.0.0/action.yml), [Pages uploader v5.0.0](https://github.com/actions/upload-pages-artifact/blob/v5.0.0/action.yml), [pinned uploader runtime](https://github.com/actions/upload-artifact/blob/bbbca2ddaa5d8feaa63e36b76fdaad77386f024f/action.yml), [checkout v7](https://github.com/actions/checkout/blob/v7/action.yml), [setup-node v7](https://github.com/actions/setup-node/blob/v7/action.yml), [deploy-pages v5](https://github.com/actions/deploy-pages/blob/v5/action.yml).

Verification: [maintenance workflow run](https://github.com/ishitasingh-art/competitive-intelligence-engine/actions/runs/48370567233) completed build and deployment successfully. Local checks passed: lint, typecheck, 152 unit tests, formatting, evaluation fixtures, normal/Pages builds, artifact verification, 78 regression browser tests and 10 Pages browser tests. Both job logs and check annotations contain no Node.js 20 runtime deprecation warning. The public page and its entry JS/CSS return HTTP 200.

A separate upstream `[DEP0040]` warning for Node’s deprecated `punycode` module appears while running `actions/deploy-pages@v5`. This action already runs on Node 24 and resolves to the current stable v5.0.1. No newer stable release was available at review time; the warning is recorded here without suppressing it, forcing a runtime or modifying upstream code. Deployment succeeds.
