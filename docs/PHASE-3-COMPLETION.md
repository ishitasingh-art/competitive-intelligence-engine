# MarketLens AI — Phase 3 completion report

## Work completed

A curated, public-source B2B commerce case study is integrated alongside the preserved synthetic demo on `phase-3-commerce-research`, based on Phase 2 commit `c6c4a55`. No merge into `main` or public deployment is included.

The researched workspace uses Salesforce Commerce Cloud (B2B focus) as the primary product and Shopify Plus, Adobe Commerce and BigCommerce as competitors. It reuses all six modules, source inspection, project selection and selected-project Markdown export. It includes ten comparison dimensions per company, three opportunity hypotheses, three battlecards and four GTM recommendations with target audiences and proposed experiments.

No live collection, automated crawling, scraping feature, paid API, AI API integration, login, database or background worker was added. The app is static and needs no credentials. Source links open public pages only when a visitor chooses them; the app does not fetch their contents.

## Research sources and provenance

**Snapshot: 9 December 2026.** Sixteen evidence records reference ten distinct official public pages. All capabilities and proof points remain vendor-described, not independently tested facts. The coding assistant reviewed the text; **zero records are human-verified**. Six fields remain unknown; no researched conflict is invented.

| Company     | Exact requested public URLs                                                                                                                                                     |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Salesforce  | https://www.salesforce.com/commerce/b2b-ecommerce/ and https://www.salesforce.com/commerce/b2b-ecommerce/pricing/                                                               |
| Shopify     | https://www.shopify.com/plus/solutions/b2b-ecommerce and https://www.shopify.com/plus/pricing                                                                                   |
| Adobe       | https://business.adobe.com/products/magento/b2b-ecommerce.html , https://business.adobe.com/products/magento/pricing.html and https://business.adobe.com/products/commerce.html |
| BigCommerce | https://www.bigcommerce.com/b2b-ecommerce/ , https://www.bigcommerce.com/enterprise-pricing/ and https://www.bigcommerce.com/product/companion/                                 |

Legacy URL redirects are documented in the [source register](COMMERCE-SOURCE-REGISTER.md). A preliminary unavailable Adobe URL was not used as evidence. Publication dates are retained where reliable: Salesforce’s B2B product page exposes 22 November 2024 in its page JSON-LD. Ambiguous CMS and footer dates are not treated as publication dates.

Each record includes title, company, exact URL, retrieval/publication dates, excerpt, supported claim, limitations, source type and verification status. An offline comparison matched all **55 excerpt segments** against retrieved source text (normalizing whitespace/case and treating ellipses as omissions). That check confirms textual presence, not independent product truth, human review or full quotation-context analysis. Full source pages remain ignored scratch material; only short selected excerpts are distributed.

## Strategic findings — interpretations to validate

- **Connected workflow relevance:** Salesforce’s connected Sales/Service narrative can be tested with organizations for whom seller and service context is important. Account pricing and AI are not established unique advantages.
- **Procurement overlap:** Shopify, Adobe and BigCommerce materials describe meaningful B2B buying capabilities. Battlecards acknowledge those capabilities and avoid fabricated weaknesses.
- **Commercial comparability:** GMV-based descriptions, localized Plus starting pricing and tailored enterprise quotes do not establish total-cost rankings. The worksheet recommendation asks buyers to document scope and obtain actual terms.
- **Task-specific AI:** Agentforce, Sidekick, Adobe discovery tools and Companion address different users/tasks. The recommended comparison is job, input, output, control and entitlement—not an unqualified AI score.

No hypothesis is presented as validated demand or an achieved campaign result. See the [recruiter-facing case study](COMMERCE-CASE-STUDY.md), [positioning methodology](COMMERCE-POSITIONING-METHODOLOGY.md) and [GTM rationale](COMMERCE-GTM-RATIONALE.md).

## Architecture and trust changes

The shared schema now discriminates synthetic versus researched origin, validates source metadata and ownership, rejects placeholder/insecure source URLs, enforces comparison-dimension alignment and requires explicit human-review metadata for human-verification claims. Synthetic records cannot be inserted into the researched workspace. Supported claims cannot rest on sources explicitly awaiting verification.

Company, narrative, opportunity, battlecard and recommendation references are checked for missing evidence. Real evidence has clickable public links; demo mock URLs remain plain identifiers. Origin-aware module labels, evidence dialogs and export titles keep the two workspaces distinct. Battlecard/evidence state resets across projects.

A local documentation renderer regenerates the evidence register and full report from validated records (`npm run docs:research`). It does not retrieve sources. No dependency or infrastructure service was added. The original MIT licence, synthetic fixture, upstream README and attribution remain preserved.

## Files changed

Added:

- `src/data/commerce.ts`: the sourced case study and strategic records.
- `src/lib/project-context.ts`: origin-sensitive presentation context.
- `tests/research.test.ts`: researched validation, provenance, unknown/conflict and export tests.
- `tests/e2e/research.spec.ts`: researched workspace, source links, project switching, exports and accessibility tests.
- `scripts/generate-case-study-docs.mjs`: local-only source-register/report rendering.
- `docs/COMMERCE-CASE-STUDY.md`, `COMMERCE-RESEARCH-METHODOLOGY.md`, `COMMERCE-SOURCE-REGISTER.md`, `COMMERCE-POSITIONING-METHODOLOGY.md`, `COMMERCE-GTM-RATIONALE.md`, `COMMERCE-RESEARCH-REPORT.md`, `PHASE-3-COMPLETION.md`.
- Eight `docs/screenshots/phase3-*` review images, retaining the Phase 2 images.

Modified:

- `src/lib/models.ts`, `src/lib/analysis.ts`: origin-aware schemas, integrity checks, source search and report generation.
- `src/App.tsx`: project loading/switching, context, workspace labels, export control and state isolation.
- `src/components/EvidenceViewer.tsx`, `TrustGuide.tsx`, `ui.tsx`: real metadata, public links, trust explanation and contextual source labels.
- All six `src/modules/*.tsx`: project-aware narratives, claims, map methodology, recommendations and labels.
- `src/styles.css`: stronger contrast for company markers.
- `tests/e2e/workspace.spec.ts`: preserve original flows while replacing the obsolete future-empty case with the researched project.
- `README.md`, `AGENTS.md`, `docs/ARCHITECTURE.md`: current setup, scope, methodology and architecture.
- `package.json`, `eslint.config.js`: local documentation command, formatting and lint coverage for the new renderer. Dependencies and lockfile are unchanged.

## Verification results

Verified on Node.js 24.22.3 and system Chromium 156.0.8078.79 on 9 December 2026.

| Check                                                                     | Actual result                                                                                                                                   |
| ------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| `npm run lint`                                                            | Passed, including the new local documentation renderer                                                                                          |
| `npm run typecheck`                                                       | Passed                                                                                                                                          |
| `npm test`                                                                | 23 tests passed: 12 original and 11 researched-project tests                                                                                    |
| `npm run build`                                                           | Passed; static assets include separate synthetic and researched data chunks                                                                     |
| `npm run format:check`                                                    | Passed                                                                                                                                          |
| `npm run docs:research`                                                   | Passed; rendered 16 local evidence records and the researched report without source collection                                                  |
| Full `npm run test:e2e` with system Chromium and two workers              | 44 tests passed: 22 desktop and 22 mobile                                                                                                       |
| Targeted responsive/accessibility rechecks after narrow-button adjustment | Four tests passed: all six modules in both projects at 320/768/1024 pixels, plus researched module/evidence accessibility on desktop and mobile |
| Configured axe scans                                                      | No WCAG A/AA violations detected across all six modules and evidence viewers in both projects, on desktop/mobile                                |
| Offline excerpt comparison                                                | 55 of 55 quoted segments matched retrieved text; no unmatched segment                                                                           |
| `npm audit --audit-level=low`                                             | Zero known vulnerabilities                                                                                                                      |
| Licence and demo preservation                                             | `LICENSE` and `src/data/demo.ts` unchanged from Phase 2                                                                                         |
| `git diff --check`                                                        | Passed                                                                                                                                          |

The initial browser run found insufficient contrast on the two-letter Salesforce marker. This was corrected. Production review also caught a four-pixel overflow from the longer export label at 320 pixels; the button layout was adjusted, and the responsive test was extended to both projects before the targeted passing recheck. There are no unresolved test failures.

Vite/Rollup still emits the pre-existing non-blocking Zod comment-annotation warnings; it removes those comments and completes the build. No paid service, API or dependency was introduced.

## Screenshots

Captured from the production build. Each screenshot displays the researched project and its trust labels.

- [Market overview](screenshots/phase3-overview-desktop.png)
- [Benchmarking](screenshots/phase3-benchmarking-desktop.png)
- [Positioning](screenshots/phase3-positioning-desktop.png)
- [Opportunity intelligence](screenshots/phase3-opportunities-desktop.png)
- [Battlecards](screenshots/phase3-battlecards-desktop.png)
- [GTM recommendations](screenshots/phase3-recommendations-desktop.png)
- [Evidence viewer](screenshots/phase3-evidence-desktop.png)
- [Mobile overview](screenshots/phase3-overview-mobile.png)

## Run locally

Install Node.js 24 LTS, then from an existing checkout:

```sh
git fetch origin
git switch phase-3-commerce-research
npm ci
npm run dev
```

Open **http://localhost:3000**, then choose **B2B commerce · Public-source case study**. New-clone instructions and browser setup are in [README.md](../README.md).

## Research limitations

- Official vendor material is not independent product validation. No customer interviews, configured-platform tests or human fact review were conducted.
- Shopify served INR starting pricing. Term mapping, geography, taxes, fees and actual commercial quotes require confirmation.
- All four implementation-cost fields remain unknown. Salesforce’s buyer-defined approval details are unverified in this selected set. A named Adobe customer outcome is not established because its customer-story content was a linked fragment.
- Thirty-four of forty comparison fields are supported (85% coverage), six unknown. This is not an accuracy or product-quality score. No genuine researched conflict was established.
- Publication dates are often unavailable; pages can change after retrieval, and full archives are not distributed.
- Persona summaries, themes, map coordinates, opportunity confidence and action priorities are editorial judgments. No comparative performance, market size, willingness to pay or validated demand is claimed.
- Project selection/filters are in memory and reset on refresh. Editable projects, live ingestion, saved research, scheduled monitoring, CSV and designed PDF exports remain outside scope.
- Browser verification uses desktop/mobile Chromium, not Safari or Firefox. Automated accessibility checks do not replace a full manual audit.

## Recommended next steps

1. Review the branch, case study and source register before any merge.
2. Ask a human PMM/domain reviewer to verify factual interpretations, resolve the explicit unknowns, confirm current commercial terms and record review metadata before external sales use.
3. Validate the three hypotheses with representative buyers; only then decide whether to execute GTM experiments. No spend is authorized by this report.
4. Recheck the snapshot before public portfolio publication and choose an optional static host under separately reviewed provider terms.
5. Keep live collection and AI API functionality disabled unless separately approved with security, provenance and cost controls.
