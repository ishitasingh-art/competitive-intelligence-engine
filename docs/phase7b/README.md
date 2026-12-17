# Phase 7B — final validation and release hardening

Baseline: accepted `87520f971818d59ba7325d1682f2835528d9dd57`. Review branch: `phase-7b-final-validation`. No merge, deployment, release tag or paid/live AI.

**One production change:** reuse the existing UTC date formatter after CPU traces identified repeated constructor work. Formatting options, dates, research/analytical records and calculations remain unchanged. Both reports match digests downloaded from the frozen accepted artifact; three targeted regressions protect that contract. No redesign, new analytical capability or dependency change.

**Recommendation:** a controlled desktop-Chromium portfolio demonstration is technically supportable, subject to owner review/approval of the remaining risks. Broader browser/accessibility and independent analytical-verification claims are not supported. Two specific source-fragment gaps require a separate content/evidence decision; no analytical output was silently corrected.

| Deliverable                                                 | Report                                              |
| ----------------------------------------------------------- | --------------------------------------------------- |
| Native scan investigation and controls                      | [Firefox](FIREFOX-INVESTIGATION.md)                 |
| Safe installation investigation and actual coverage         | [WebKit/Safari](WEBKIT-COMPATIBILITY.md)            |
| Raw traces, measured optimization and mixed results         | [Performance](PERFORMANCE-INVESTIGATION.md)         |
| AI-assisted PMM review and approval-only backlog            | [Analytical quality](ANALYTICAL-QUALITY-AUDIT.md)   |
| Additional keyboard/semantics/zoom/target checks and limits | [Accessibility](ACCESSIBILITY-VALIDATION.md)        |
| Complete post-change suites and preservation                | [Verification](VERIFICATION.md)                     |
| Unresolved issues versus coverage gaps                      | [Remaining risks](REMAINING-RISKS.md)               |
| Controlled-release decision and approval boundary           | [Release recommendation](RELEASE-RECOMMENDATION.md) |

Raw results, including failed/harness controls and twelve compressed Chromium traces, are retained in [results](results/). Reproducible local tools are in [tools](tools/). Existing Phase 7 captures and deployment/rollback instructions remain applicable; no screenshot gallery was regenerated.

The analytical audit is AI-assisted, not human/customer validation. It identifies repeated connected-workflow guidance, weak experiment comparators/decision rules and two phrases lacking direct retained-excerpt support (“quantity rules” and “integration starter kits”). Proposed revisions need separate approval. Existing priorities/confidence and factual outputs are preserved.
