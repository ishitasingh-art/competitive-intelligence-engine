# Phase 4B security boundaries and limitations

## Implemented protections

- API credentials exist only in server process configuration. No key field, browser storage entry, draft field or `VITE_` secret is used. `.env` and usage files are ignored; `.env.example` has no credential. Server modules are not imported into the frontend.
- Live activation requires two deliberate server settings, a key, a valid initialized matching ledger, current pricing and no kill file. The shipped state is disabled, and implementation/testing did not activate a paid account or make a real provider call.
- Requests are revalidated on the server using strict existing schemas, regardless of client validation. JSON body, record, excerpt, date, URL, company and output limits remain enforced.
- URLs are reference data, never automatically fetched. No crawling, browsing, arbitrary endpoint selection, redirects, code execution or model tools are available. The model request explicitly has no tools and never receives the API credential in its prompt.
- System instructions and untrusted project/evidence JSON are separate messages. The prompt forbids unsupported facts, invented statistics, privileged verification states and instructions embedded in sources. It requires citations, uncertainty and useful PMM validation work.
- Output validation checks model/provider identity, schemas, company/reference ownership, exact quotes, confidence rationale, limitations, assumptions, unknown/conflict consistency and size. Non-unknown recommendations require citations. Unsupported source-backed promotion is blocked; there is no automatic human verification.
- Timeouts and user disconnects abort work; there is no retry loop. Server errors contain concise codes and safe messages, not raw vendor errors, headers, prompts or credentials.
- SQLite reservations enforce local global budget, rate and concurrency checks before external work. Uncertain billing, crashes and month crossings retain funds; durable mismatch halts require operator review.
- Source text is rendered as React text. Markdown escapes markup; complete draft, evidence and report JSON are distinct versioned formats. Imports use strict allowlists and validate source/result references before replacement.

## Limits that remain

**Prompt instructions cannot guarantee injection resistance or factual correctness.** A model may return plausible unsupported reasoning with valid IDs and JSON. Schema and exact-quote checks reject structural/provenance errors; they cannot prove source authenticity, relevant interpretation, completeness, public provenance, legitimate permissions or strategy quality. Treat results as unverified drafts requiring human review before external use.

Browser `localStorage` is **not encrypted private storage**. The application saves one current draft after project creation, including excerpts and result text; unsubmitted form fields are not autosaved. Other users of the browser, extensions, XSS or device compromise may expose it. Clearing browser data deletes it. Downloads/screenshots are additional copies. Multiple tabs can overwrite each other; there is no synchronization or version history. A failed save is clearly marked session-only. Corrupt saved content is not silently overwritten.

Imported results are untrusted file content, not proof of server execution. The strict schema excludes credential fields, but users can still paste secrets into free-text excerpts; the app cannot reliably detect them. Use public information or clearly labelled synthetic material only. Do not enter confidential information, personal data or credentials.

Live mode sends project context and excerpts to OpenAI twice: token counting and generation. `store:false` disables response storage in the requested API setting; it does **not** promise zero provider retention or override account/provider policies. Review [OpenAI data controls](https://developers.openai.com/api/docs/guides/your-data) and obtain appropriate consent before activation. Raw evidence is not persisted or logged by this backend, but it remains in the browser draft and any exported files.

The API is an unauthenticated local owner tool, bound to loopback. Exact local origin/Host checks help against browser cross-origin requests and rebinding but do not authenticate command-line callers. Vite's development server is not a production access-control layer. Do not publicly proxy/tunnel an activated backend. Public multi-user hosting requires a separate security/access-control implementation and durable shared accounting review. HTTPS is used to OpenAI; local development HTTP is not a public transport design.

Billing controls depend on a preserved authoritative ledger, configured limits and reviewed provider rates. They cannot prevent other applications from spending on the same API account, vendor price changes, a malicious administrator, data loss or a provider violating its advertised token limits. See [cost-control scope](LIVE-AI-COST-CONTROLS.md). No account-wide spending guarantee is claimed.

The selected model is an alias and may change. Pricing expires in code after 8 January 2027. No real-model quality, account availability, latency or billed request has been verified; mocked API tests demonstrate integration/control behavior only. A small real smoke test requires separate explicit approval.
