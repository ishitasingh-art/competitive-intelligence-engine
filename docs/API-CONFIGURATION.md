# Running the optional local API — beginner guide

**Live AI remains disabled. Do not purchase credits, create a paid account, add a real key or activate billing as part of setup for this release.** Simulation, curated workspaces and draft saving need no API account. The OpenAI integration is implemented and tested with mocks; it has not made a live model call.

## Free frontend

Install **Node.js 24 LTS, version 24.12 or later**, and Git. In Terminal/PowerShell:

```sh
git clone https://github.com/ishitasingh-art/competitive-intelligence-engine.git
cd competitive-intelligence-engine
git switch phase-4b-live-ai
npm ci
npm run dev
```

If already cloned: `git fetch origin`, then `git switch phase-4b-live-ai`, `npm ci` and `npm run dev`. Open **http://localhost:3000/#/ai-workspace**. Choose simulated analysis for free offline processing. The app's initial JavaScript/assets must first be available locally; there is no service-worker install/offline cache.

## Optional disabled backend

Open a second terminal in the same repository:

```sh
npm run server
```

It listens at **http://127.0.0.1:3002** and remains disabled without approved activation. In the app, choose AI mode and **Check backend & usage** to see the disabled status. Vite forwards `/api` to the backend. Only the exact local port-3000 origins are allowed. If you change the frontend port, update and review the server's origin allowlist too. Public Cloud previews can show simulation but are intentionally not allowed origins for live calls.

No `.env` file or ledger is required for disabled mode. Node may show an experimental SQLite warning on supported releases; the repository uses Node's built-in module, not a downloaded database service. Stop each terminal with Ctrl+C.

## Configuration prepared for a later, explicitly approved activation

The committed `.env.example` contains placeholders and disabled flags. After the owner separately approves a concrete activation and budgets:

1. Copy `.env.example` to `.env` in the repository root (PowerShell: `Copy-Item .env.example .env`; macOS/Linux: `cp .env.example .env`). The file is ignored by Git. Never commit it or paste its contents into chat.
2. Keep live mode disabled while initializing a new, empty ledger with `npm run ledger:init`. This creates `var/usage.sqlite` once and prints a **non-secret ledger ID**. Put that ID in `AI_LEDGER_ID` in `.env`. Initialization refuses an existing ledger and never resets it.
3. Provide the API credential through server-only `OPENAI_API_KEY`. Never use a `VITE_` prefix, React input, browser storage, draft JSON or GitHub file. No credential is provided with this project.
4. Review model availability and current prices. Set owner-approved token limits, output limit, per-run/monthly budgets, rate, concurrency and timeout. The shipped sample ceilings are conservative examples, not approval to spend.
5. Only after explicit approval set **both** `AI_ENABLED=true` and `AI_BILLING_APPROVAL=explicitly-approved`, then restart the server. Setting one is insufficient. This implementation has deliberately left both inactive.
6. Confirm backend status and budget availability, acknowledge off-device processing in the UI, then perform a separately approved small live smoke test. Do not infer success from mocked acceptance tests.

The live server requires an existing matching ledger. Missing/mismatched/corrupt accounting fails closed. Keep the ledger on durable local disk; never use ephemeral serverless storage, NFS, independent replicas or a fresh file per restart. The backend is a local owner tool, not an authorized public API. See [deployment and accounting limits](LIVE-AI-COST-CONTROLS.md).

## Stop and recover

- Set `AI_ENABLED=false` and restart to disable new live requests.
- For an immediate running-server kill switch, create **`var/AI_DISABLED`** (PowerShell: `New-Item var/AI_DISABLED -ItemType File`; macOS/Linux: `touch var/AI_DISABLED`). New runs are blocked and in-flight work receives cancellation within about 250 ms. Cancellation cannot guarantee a refund or stop already-billed provider work.
- Do not delete/reset the ledger to clear budget, crash holds or rate limits. Unknown outcomes intentionally retain their maximum reservation. Stop the server, reconcile provider usage manually, and review a controlled ledger migration/reconciliation before restoring service. No automatic release/reset command is supplied.
- A crash can leave active capacity reserved. This blocks further work until operator review. Back up the ledger with the server stopped; do not copy/reset it during a live transaction.
- Errors never contain raw vendor errors or keys. If unavailable, return to simulation; do not repeatedly retry paid requests blindly.

For a production static preview: `npm run build`, then `npm run preview`. Vite's production preview does **not** proxy `/api`; it demonstrates static simulation and saved drafts. Deploying a live frontend/backend together is a separate task requiring access control and durable accounting review.
