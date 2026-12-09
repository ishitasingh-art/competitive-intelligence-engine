# Server-enforced cost and access controls

**No live calls or charges have been activated.** This document describes implemented controls, not authorization to spend. The default and `.env.example` keep both activation settings off. Tests inject mocked HTTP transport and never contact OpenAI.

## Limits actually enforced

| Control                | Shipped value                                  | Enforcement                                                                                                |
| ---------------------- | ---------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| Model/endpoint         | `gpt-6-luna`, fixed OpenAI Responses endpoints | Server-owned constants; no browser override                                                                |
| Input                  | 20,000 tokens                                  | Official count endpoint includes roles, instructions, data and structured schema; reject before generation |
| Output                 | 8,000 tokens                                   | Sent as provider `max_output_tokens`; returned usage is checked                                            |
| Per-run ceiling        | $0.01                                          | Full worst-case cost must fit before provider work                                                         |
| Global monthly ceiling | $1.00                                          | Atomic reservation in the shared local ledger; UTC calendar month                                          |
| Rate                   | 3 accepted runs per rolling minute             | Persisted start times, global across this ledger                                                           |
| Concurrency            | 1 active run                                   | Persisted active rows, atomic with budget/rate checks                                                      |
| Provider deadline      | 60 seconds total                               | Covers count + generation; abort plus independent deadline race                                            |
| Retry                  | None                                           | Each user-triggered retry is a new budget/rate-checked run                                                 |
| Kill switch            | Disabled environment or `var/AI_DISABLED`      | Checked before work, before generation and every 250 ms in flight                                          |
| Pricing validity       | Through 8 January 2027                         | Later requests blocked until code/pricing review                                                           |

Configuration permits only bounded integer limits. The current safe maxima are 32,000 input tokens, 12,000 output tokens, 10 accepted runs/minute, two concurrent runs and a 120-second deadline. Per-run/monthly configuration is capped at $100. These bounds are code limits, not recommendations or spending approval. A ceiling smaller than the full configured reservation blocks all live runs even when a particular request might be cheaper.

Request bodies are bounded to 300,000 bytes. Generation envelopes are bounded to 1,000,000 bytes; the existing analysis validator separately limits the result to 750,000 bytes. No silent source truncation is used. Invalid count responses, invalid output or provider failures are not repaired or retried.

## Reservation and reconciliation

Amounts are integer **nanodollars** to avoid floating-point budget comparisons. Server-owned accounting rates are $0.15/M input and $0.625/M output, above reviewed standard rates. With 20,000/8,000 limits, the maximum reservation is **$0.008**. Budget checks reserve the maximum configured input plus maximum output, not an optimistic average or browser estimate.

Within `BEGIN IMMEDIATE`, the ledger checks its durable halt state, per-run ceiling, monthly total plus all outstanding holds, active concurrency and recent request count, then inserts one reservation before any provider call. Separate backend objects/processes on the same local file serialize reservations. SQLite lock/write errors fail closed.

For a completed or failed response with valid usage from the expected model, the ledger accounts actual returned tokens at the conservative rates and releases the remainder. A refusal or invalid analysis can still be billable. Input rejected solely because the successful count exceeds the input limit generates no model response and releases the generation reservation.

Unknown billing outcomes—network failures, unreadable/oversize output, missing usage, timeout or cancellation—retain the **full maximum reservation**. A stopped request is not a refund. Transport abort is best effort; late work is prevented from issuing generation after cancellation, and late replies do not release an uncertain hold.

A crash leaves active reservations in place. They are not automatically expired on restart. Unknown holds count against **every future month** until manual reconciliation, and can exhaust the budget. Runs crossing a UTC month boundary also retain their full hold because provider invoice timing is uncertain. This deliberate conservatism can block legitimate work; it avoids silently freeing money that may already have been spent.

Returned model/usage mismatches durably halt new reservations. If returned cost exceeds its reservation, the ledger retains the larger amount and halts. This detects an overrun after it happens; it cannot reverse a provider charge. Accounting failures stop the local service. Operator intervention is required; no reset/release command is provided.

## Minimum durable infrastructure

A single **persistent local SQLite file**, created explicitly once, is required. Its generated identity must match server configuration. Server startup does not create or reset it. Missing, mismatched or corrupt ledgers block live mode. The database uses synchronous full durability; it stores hashes/counters, not evidence text or keys.

This is suitable for one owner backend on one machine, with all processes using the same local file and configuration. A real deployment needs a durable disk/volume. An ephemeral filesystem, independent replica files, NFS volume or restoring an older backup cannot preserve the claimed application-wide ceiling. For multiple hosts, replace the ledger with one authoritative transactional shared store and test reservation races again. Do not enable multiple independent instances in the meantime.

Keep API budgets/model settings identical across processes. Protect the ledger directory, identity and backups. Deleting, editing, rolling back or reinitializing the ledger can bypass accounting; application code cannot defend against its server administrator. Back up only with the server stopped and reconcile before restoring an older file.

## What the cap does not guarantee

The ceiling is an **application accounting cap** conditional on preserved shared state, reviewed prices and provider compliance with the requested limits. It is not an OpenAI account-wide invoice guarantee. It excludes other API clients/projects, taxes, exchange rates, unknown future pricing, account modifications and admin tampering. Configure a dedicated project/key and provider-side controls as additional protection before activation.

The backend is local-only and unauthenticated. Host/origin checks and rate limits do not authenticate a user; command-line callers can forge headers. Do not expose it publicly. A public multi-user backend requires proper authentication, authorization, shared quotas, abuse controls, TLS and deployment review. Static portfolio demonstration can remain free with no live endpoint.

See [configuration and stopping instructions](API-CONFIGURATION.md) and [pricing sources](MODEL-PRICING-ASSESSMENT.md).
