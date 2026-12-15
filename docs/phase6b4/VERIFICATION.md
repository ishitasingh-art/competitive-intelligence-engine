# Verification and functional preservation

## Scope

Parent commit: `4808fe842d96add06fae59446f2f9f6b3ad50984`. Review branch: `phase-6b4-experience-refinement`. All 19 original test files remain unchanged; one browser test file adds six checks, exercised in desktop and mobile projects.

## Results

| Check                                                               | Result                                                                                                      |
| ------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| `npm run check` (lint, TypeScript, unit/integration, default build) | Passed; 167 tests in 10 files                                                                               |
| Complete local browser suite                                        | All 138 cases executed; initial run 136 passed and 2 failed on the same bold-label contrast issue           |
| Final browser regression rerun                                      | 16 passed: all 12 new desktop/mobile cases and both affected original tests in both browser projects        |
| `npm run format:check`                                              | Passed                                                                                                      |
| `npm run eval:validate`                                             | Passed: A/B/C synthetic fixtures, including unknown and contradiction probes                                |
| `npm run eval:prepare`                                              | Passed offline; no provider call or approval                                                                |
| `npm run build:pages` / `verify:pages`                              | Passed; six allowlisted project-prefixed static files, no backend/API/credential markers                    |
| Final Pages browser acceptance                                      | 10 passed (desktop and mobile)                                                                              |
| Strategy accessibility comparison                                   | 48 states per artifact: 36 baseline incompletes → 0 refined; zero violations                                |
| Seven-route and AI-state accessibility                              | 30 refined states: zero violations/incompletes/document overflow                                            |
| Native 200% and 400% browser zoom                                   | Seven routes at each level: zero document overflow; focus observations and representative captures retained |

The complete suite was not represented as a single all-green run: it detected two instances of one real CSS regression. After correction, the affected original cases and every new case were rerun successfully. The original assertions were not altered. All 138 distinct browser cases have passing coverage across the complete run and final targeted rerun.

## New regression coverage

1. Delayed local data keeps the footer below the initial viewport and the strategy banner stable on desktop and phone.
2. The reading toolbar cannot overlap scrolled narrative text; the end exit restores visible toggle focus.
3. Tablet navigation preserves current-route focus, Escape restoration and route selection; a 360×228 CSS viewport keeps the current link visible.
4. Battlecard selection updates an open inspector with the selected card’s existing references and does not open a closed inspector.
5. Unsaved AI input survives navigation without writing a local draft.
6. Analysis categories expose a keyboard-accessible group; simulated evidence and output retain unverified labels and literal source inspection.

The original landscape/gap accessibility test detected a bold-label contrast regression during development. CSS was corrected; the assertion was preserved and rerun. No failing expectation was removed, weakened or converted to a skipped check.

## Preservation review

`git diff 4808fe8` confirms no changes to research data, source excerpts, data models, schemas, analytical helpers, scoring or priority logic, backend/provider implementation, privacy controls, local draft logic, export implementation, fixtures/validators, dependencies/lockfile, MIT licence, original attribution or GitHub Actions/deployment configuration.

Production changes are limited to `App.tsx`, Battlecards, the reading frame, the analysis navigation group and the existing three stylesheets. The App changes set a strategy styling class before loading, keep drawer focus visible and synchronize a Battlecard’s existing source IDs. No analytical relationship is created. The workspace component stays mounted to preserve existing unsaved input behavior.

Original unit/integration tests cover calculations, data validation, exports, drafts, evaluation integrity and mocked provider safeguards. Browser checks cover original route, evidence, project, recovery, import/export, privacy and simulated/mocked AI behavior. Public Pages tests run against the local static subdirectory build without a backend. No provider key, paid call, live AI activation or spending-limit change is part of this phase.

## Boundary checks

- Main remains `9b3faa0b313cbd9789ac895220c0d1b9bd0d1102`; earlier development branches remain intact.
- No merge, release, deployment or Presentation Mode work.
- No public backend. Review servers serve only local frontend artifacts; test provider responses are mocked.
- Before/after captures contain the original public research or labelled synthetic test inputs.
- Generated browser profiles, test traces, logs, build artifacts and scratch files remain in ignored `work/`, `test-results/` or `dist/`. Only curated documentation, review tools, screenshots and results are included.
- The existing static artifact verifier checks its allowlist, project base path and absence of server/API/credential markers. This is a bounded security check, not a claim that all possible secrets are detected.

See [accessibility](ACCESSIBILITY.md) and [readiness](READINESS.md) for unperformed screen-reader, physical-device and cross-engine testing. Automated success does not certify those areas.
