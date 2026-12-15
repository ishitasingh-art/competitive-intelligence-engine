# Verification and functional preservation

Baseline: approved Phase 6B.1 commit **`7b0a2d87ac034a42e765a10db2cc29b0450c582a`**. Work is isolated on `phase-6b2-interactive-intelligence`.

## Checks

| Command/check                                              | Result                                                                                                                                  |
| ---------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| `npm run check`                                            | Pass: ESLint with zero warnings, TypeScript, 162 unit tests in 9 files, ordinary production build                                       |
| `npm run format:check`                                     | Pass for the existing configured source paths                                                                                           |
| Explicit formatting/lint of review tools and documentation | Pass: explicit Prettier check and ESLint for all new review files/tools                                                                 |
| `npm run eval:validate`                                    | Pass: 3 offline fixtures                                                                                                                |
| `npm run eval:prepare`                                     | Pass: ignored offline request/draft preparation; no provider call                                                                       |
| `npm run build:pages`                                      | Pass: build and verifier; 6 allowlisted files with project-prefixed assets and no API/server/credential markers                         |
| New focused browser suite                                  | Pass: 16 cases across desktop/mobile                                                                                                    |
| Complete local browser suite                               | Pass: 108 desktop/mobile cases, including all 92 pre-existing cases (7.6 minutes)                                                       |
| Existing production Pages suite                            | Pass: 10 desktop/mobile cases against the production subdirectory artifact (1.6 minutes)                                                |
| Expanded-state accessibility/viewport audit                | Pass: 24 scans across both projects at 320/390/768/1440px; no violations, incomplete checks, page errors, external requests or overflow |

The pre-existing Zod/Rollup pure-annotation warnings remain. No dependency update or unsupported workaround is introduced. Build verification and bounded credential-pattern checks are not exhaustive security certification.

## Added tests

Five unit cases in `tests/interactive-intelligence.test.ts` exercise the original fixture semantics: four synthetic unknowns plus one conflict, supported vendor assertions excluded from the gap set, owned conflict citation OL-04 preserved, scoped ID/text search, uncited researched unknowns, and original object/data preservation.

Eight browser cases run in each of the existing desktop/mobile projects:

1. All companies selected on the map: exact original coordinates, synchronized list/headline/audience/themes/rationale/strength/watchout, one pressed company and no page navigation.
2. Keyboard list selection and disclosure; focus retention and reduced-motion behavior; mobile map alternative.
3. Open source dock follows company ownership and exact excerpts, closes back to the selected control, and never opens unprompted.
4. Project switching resets selection; synthetic profile fallback and complete original methodology retained.
5. Synthetic gaps: company/state/search filters, conflict not reconciled, OL-04 source navigation and uncited unknowns preserved.
6. Researched gaps: company-wide evidence is not substituted for missing claim evidence, correct empty conflict filter, project filter reset and comparison table retained.
7. Actual touch emulation in a phone context: company list tap, native source modal, dismissal/focus restoration and no page overflow.
8. Selected landscape and conflict-gap states pass configured axe checks at desktop and tablet widths, including no incomplete chart contrast check.

The 157 pre-existing unit tests, 92 local browser cases and 10 Pages acceptance cases are unchanged. Existing coverage includes six routes, both curated projects, research/source ownership and trust classifications, exports, simulator behavior, local drafts/imports/deletion/privacy, mocked provider errors/cancellation and public-build live-mode prevention. No real OpenAI request occurs.

## Preservation review

Only `App`, Positioning, Benchmarking, the stylesheet import, a new scoped stylesheet, new presentation components/helper, the phase-specific repository instruction, new tests and review documents change.

No edits to:

- `src/data`: original fixture text, dates, coordinates, evidence IDs and excerpts.
- `src/lib/models.ts`, existing analysis/validators, ranking or scoring functions.
- `src/lib/ai`, `server`, provider configuration, usage ledger or spending controls.
- Export/privacy implementations, local draft persistence, dependency manifests or lockfile.
- `.env.example`, deployment configuration/workflow, MIT licence or upstream attribution.
- Any pre-existing functional test or earlier-phase documentation.

New helper results are read-only views of original company and claim records. UI counts report filtered record matches, not research completeness, confidence or market strength. Existing comparison-table logic is preserved. The source dock and citation index from Phase 6B.1 are reused without edits.

The backend is not started or exposed. No new credential, external service, billing change or live model execution is introduced. The Pages artifact still contains the disabled no-network provider stub. Main/v1.0.0 and earlier branches are preserved. The feature-branch push does not trigger the existing Pages deployment workflow.

## Interpretation limits

Configured axe rules, scripted Chromium behavior and developer visual review do not prove correct strategic reasoning or complete assistive-technology/cross-browser usability. See [known limits](LIMITATIONS.md), [visual observations](VISUAL_REVIEW.md) and [local performance measurements](PERFORMANCE.md). No customer study, adoption, business outcome or task-time improvement is claimed.

Logs/traces remain in ignored `work/phase6b2` and `test-results/`. Committed captures use only existing public or labelled synthetic fixtures. No private draft, key, usage ledger or generated evaluation candidate is committed or deployed.

## Final review evidence

[Expanded-state audit](accessibility.json) · [Preservation and bounded credential check](scope-checks.json). The new tests supplement the existing suites; no assertion was weakened, disabled or removed. Test provider traffic stays mocked.

For the new opaque map and selection controls, computed sRGB contrast pairs are: ink on surface 14.90:1, muted text on surface 6.03:1, white selected initials on rust 6.66:1, and rust selection indicator on the active wash 5.31:1. These are checks of the specified color pairs, not certification of every app state or assistive-technology behavior.

Reproduce the broad audit using `docs/phase6b2/tools/audit-experience.mjs` against the locally served Pages artifact; see the visual and performance reports for server setup. It expands source limitations and gap context/state definitions as well as inspecting source dialogs.
