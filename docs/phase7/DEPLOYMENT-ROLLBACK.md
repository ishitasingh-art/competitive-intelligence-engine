# Deployment and rollback checklist — prepared, not executed

## Approval boundary

This phase does not authorize merging, tagging, workflow dispatch, Pages settings changes or deployment. A qualifying merge into main automatically triggers the existing Pages workflow. Obtain approval for the exact reviewed candidate SHA and explicit acceptance/resolution of remaining risks **before** merging. Retain all earlier branches and original history. Paid AI/local backend exposure remains excluded even after a static release approval.

## Before an approved release

- Confirm clean `phase-7-release-readiness`, baseline ancestry `0f3e7a8`, unchanged protected paths, full intended six Phase 6 commits and no unrelated files. Rebase/merge conflicts or code changes invalidate the final verification until rerun.
- Resolve or explicitly accept R0–R3 (Firefox scan crash, WebKit/Safari, assistive technology/devices, real-user validation). Resolve or explicitly accept R9 (measured performance variability), and review demo disclosures. Use the supplied browser projects on a suitable WebKit host; do not disable browser protections to manufacture coverage.
- Preserve the currently published main SHA (`9b3faa0b313cbd9789ac895220c0d1b9bd0d1102` at this review), current release/tag reference and known-good static artifact before publishing. If main has moved, inspect it and update this record first.
- Use Node 24.12+ and the committed lockfile: `npm ci`, `npm run check`, `npm run format:check`, `npm run eval:validate`, `npm run eval:prepare`, `npm run test:e2e -- --workers=2`, `npm run build:pages`, `npm run test:pages -- --workers=2`. Run the additional release browser suite; preserve its scope and reports. Do not run a real provider.
- Generate runtime notices after any separately approved dependency change with `node scripts/generate-third-party-notices.mjs`; validate notices and licences. No dependency update is needed for this candidate.
- Verify only `dist/` is uploaded: nine allowlisted static files including notices; exact `/competitive-intelligence-engine/` base, hashes, no backend/key/ledger/private draft/evaluation files. Keep Pages no-network client and imported-draft restrictions intact.
- Confirm existing workflow security controls: Node 24, supported action majors, `contents: read`, non-persistent checkout credentials, deployment-only Pages/id-token permissions, `enablement: false`, protected environment and serialized Pages deployment. Do not change settings or force a workaround.
- Export any useful public/synthetic draft before testing across origins. Curated UI selections/presentation state are not persisted across reload. No production secrets belong in Vite variables.

## After explicit approval only

1. Merge with history preserved; no squash/reset that discards original development commits. Do not delete earlier branches. Tag/release only if separately authorized.
2. Observe the actual workflow run for the merged SHA through build, all suites, static artifact verification and deploy. Do not equate a successful local build with a successful deployment.
3. Open https://ishitasingh-art.github.io/competitive-intelligence-engine/ in fresh and previously open sessions. Confirm exact deployed SHA/artifact, subdirectory assets, seven routes and reloads, research/synthetic disclosures, source modal, competitor selection, long content, GTM selection, first presentation entry, six chapters, source access and exit restoration.
4. Recheck public AI mode disabled, no backend calls, no server files, export fidelity and optional local draft restoration. Confirm notices URL works. Review compact navigation/keyboard and responsive states on supported browsers/devices.
5. Only after deployment is independently verified update README's candidate-versus-published statement and demo recording. Record workflow URL, commit, UTC time, browser/device and results. Do not claim this checklist has already run.

## Rollback triggers and procedure

Rollback for broken assets/routes, lost source access, privacy/provider-boundary failures, widespread inaccessible navigation or a substantive regression that cannot be promptly corrected. First pause promotion, preserve workflow logs/failed SHA and explain user impact. Do not expose a backend or enable paid AI as a workaround.

With owner approval, revert the release merge through a reviewed history-preserving revert and let the same static workflow redeploy the known-good main tree/artifact. Alternatively redeploy an independently verified prior approved static artifact through the normal authorized workflow. Avoid force-resetting main or deleting development branches. Keep the candidate branch for diagnosis.

Verify the rollback's actual workflow and public URL/assets/routes, record the restored SHA and reopen the defect. For users with stale tabs, recommend reload after exporting useful drafts; never clear localStorage remotely or silently reload unsaved work. Existing local draft schemas were not changed by Phase 6/7; rollback requires no backend/database migration or ledger/spending-limit reset.
