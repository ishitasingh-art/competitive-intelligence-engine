# MarketLens AI — Phase 6A experience research

**Recommendation:** Editorial Intelligence as the main identity, Interactive Lab behavior for purposeful exploration, and Cinematic chapters as an optional presentation mode. One coherent system—not three production skins.

Research only. **Production frontend, analytical logic, validators, tests, dependencies and live deployment are unchanged. Phase 6B is not approved or implemented.** Reviewed baseline: v1.0.0 commit `9b3faa0`; work is isolated on `phase-6a-experience-research`.

## Review the visual directions

[Three-direction comparison](prototypes/concept-comparison.png) · [A desktop](prototypes/editorial-desktop.png) · [B desktop](prototypes/lab-desktop.png) · [C desktop](prototypes/cinematic-desktop.png)

![Three isolated concept directions](prototypes/concept-comparison.png)

- **A / Editorial Intelligence:** an existing finding leads; supporting research stays nearby. [Phone](prototypes/editorial-mobile.png) · [Evidence dock](prototypes/editorial-evidence-desktop.png).
- **B / Interactive Intelligence Lab:** select a company, inspect existing editorial coordinates/themes and filter real evidence gaps. [Phone](prototypes/lab-mobile.png) · [Evidence dock](prototypes/lab-evidence-desktop.png).
- **C / Cinematic Intelligence Workspace:** navigate existing findings and hypotheses in a stakeholder-friendly sequence. [Phone](prototypes/cinematic-mobile.png) · [Evidence dock](prototypes/cinematic-evidence-desktop.png).

Screens are working isolated HTML studies, not a shipped redesign. The original complete application remains intact. Public-source data is an unchanged copy of the dated validated commerce fixture; no new confidence scores, positioning coordinates or analytical relationships are introduced. Source order is not a computed importance ranking. No user preference/comprehension study has been conducted.

## Ten requested deliverables

1. [PRODUCT_EXPERIENCE_AUDIT.md](PRODUCT_EXPERIENCE_AUDIT.md)
2. [DESIGN_REPOSITORY_RESEARCH.md](DESIGN_REPOSITORY_RESEARCH.md)
3. [INTERACTION_OPPORTUNITIES.md](INTERACTION_OPPORTUNITIES.md)
4. [THREE_DESIGN_CONCEPTS.md](THREE_DESIGN_CONCEPTS.md)
5. [DESIGN_SYSTEM_PROPOSAL.md](DESIGN_SYSTEM_PROPOSAL.md)
6. [DATA_STORYTELLING_STRATEGY.md](DATA_STORYTELLING_STRATEGY.md)
7. [EXPERIENCE_ARCHITECTURE.md](EXPERIENCE_ARCHITECTURE.md)
8. [FRONTEND_TRANSFORMATION_ROADMAP.md](FRONTEND_TRANSFORMATION_ROADMAP.md)
9. [EXPERIENCE_QUALITY_RUBRIC.md](EXPERIENCE_QUALITY_RUBRIC.md)
10. [VISUAL_QA_BASELINE.md](VISUAL_QA_BASELINE.md)

[Immutable research-source manifest](research-sources.json) · [Measured QA record](qa-results.json).

## Try the isolated concepts

From the repository root, with Python 3 installed:

```sh
python3 -m http.server 3003 --bind 127.0.0.1 --directory docs/phase6a
```

Open **http://localhost:3003/prototypes/index.html** or the [comparison gallery source](prototypes/review.html). Stop with Ctrl+C. GitHub shows HTML source; it does not execute the prototypes. Serve the folder rather than opening files directly, because the concepts load a local JSON snapshot. No npm install, backend, credentials, model or external service is needed for the concepts themselves.

Try citation buttons, Escape/Close/focus return, company selection and gap filtering (B), reading mode (A/C), and chapter navigation (C). All content is public or clearly labelled synthetic; no private data is uploaded. No prototype imports production modules or third-party UI-library source.

## Reproduce captures/checks

Use existing project dependencies and Playwright tooling; no new packages are required. Run commands from the repository root. Do not run ordinary builds while the Pages preview is being captured.

Terminal 1, baseline:

```sh
npm run build:pages
npm run preview:pages -- --host 127.0.0.1 --strictPort
```

Terminal 2, capture production baseline/state screens:

```sh
node docs/phase6a/tools/capture-baseline.mjs
node docs/phase6a/tools/capture-states.mjs
node docs/phase6a/tools/capture-workspace.mjs
```

Start the isolated Python server above, then run:

```sh
node docs/phase6a/tools/check-concepts.mjs
```

On this Linux Cloud machine, prefix capture/check commands with `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH=/usr/bin/chromium`. Without that override, the scripts use the browser installed for Playwright. The tools write review outputs to ignored `work/phase6a/` and intentional PNG captures to this documentation directory. Fresh contexts isolate drafts; the workspace capture explicitly uses synthetic content. The snapshot can be regenerated from local validated public-source data with `node docs/phase6a/tools/export-snapshot.mjs`.

## Limitations and approval boundary

The reviewed branch has no dedicated Strategy Workspace/Report Builder or numerical opportunity-ranking model. Those concepts are scoped honestly in the support matrix. Aceternity's official licence/docs were inaccessible (403); no code from it is recommended. Candidate libraries were source-reviewed, not installed or bundle-benchmarked. Automated scans do not establish complete WCAG compliance or human comprehension. The live OpenAI integration remains disabled/unvalidated.

Approve a primary direction, overview/evidence vertical slice and the unresolved decisions in [the concepts](THREE_DESIGN_CONCEPTS.md#decisions-for-approval) before Phase 6B. An approval of the visual direction does not authorize new analytical metrics, paid AI, public backend or deployment.

MarketLens builds on bonus414/ai-competitor-toolkit. Original MIT licence, attribution, prior branches and release history are preserved.
