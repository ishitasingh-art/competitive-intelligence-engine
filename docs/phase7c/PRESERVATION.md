# Preservation assessment

The scoped SSR comparison loads the accepted `01c3f4b` project and current project through the same unchanged validator. Reversing only the three strings in `corrections.json` makes the entire project object deeply identical. This covers every evidence record/excerpt/URL/date/reference, classification, coordinate, priority, experiment, unrelated card and other nested field—not just the visible corrected fields.

The export implementation and all `src/lib`, components/modules, simulation/draft/provider/server code, configuration, dependencies/lockfile, evaluation, deployment workflows and original MIT licence remain unchanged. `docs/COMMERCE-SOURCE-REGISTER.md` is unchanged. The existing generated commerce report is updated in exactly three corresponding lines; previous phase reports remain historical records.

## Export content changes

The commerce Markdown export changes legitimately:

- Before: **34,759 bytes**, SHA-256 `271ee07ba695da5b8debb91ba9de45cdbb59f8ace21013f8113766675ec6c7fe`.
- After: **34,707 bytes**, SHA-256 `825d95b5061bce8532a92d56f49f782d56b27bc7f51c828f4093c240af91194c`.

The exact before/after text is in [export-changes.txt](results/export-changes.txt). Reversing only those three substitutions restores the original report exactly. This is **not** a byte-identical corrected commerce report. The synthetic report retains its original digest and contents. No export-format, implementation or workflow changes are made.

Of 26 existing test files, only `tests/release-hardening.test.ts` needs a content-aware adjustment. Its original digest values remain unchanged: the test reverses the three explicitly authorized commerce substitutions before checking the historical digest; the synthetic expectation is unchanged. A separate new test file checks actual corrected wording, original reference arrays, source ownership, retained supporting text and export propagation. No prior assertion is removed to allow unrelated changes.

[Machine-readable preservation results](results/preservation.json) and [reproducible comparison](tools/check-preservation.mjs) record these checks. The utility scopes local SSR dependency discovery to avoid scanning ignored downloaded HTML; it does not alter application/deployment configuration or execute a research/provider request.
