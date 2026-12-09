# Commerce research methodology

## Scope and access

Primary product: Salesforce Commerce Cloud, focused on B2B Commerce. Comparison set: Shopify Plus with Shopify’s public B2B materials, Adobe Commerce, and BigCommerce’s B2B/enterprise materials.

On 9 December 2026, read-only access to selected official public pages was checked and returned usable product content for all four vendors. An initial Adobe URL returned 404; an available official legacy URL redirected to the current B2B page. It is recorded in the source notes. No unavailable page is treated as evidence.

Research used individual selected public URLs and offline text review. No recursive link-following, scheduled acquisition, website crawler, scraping endpoint, private system, account login, Salesforce internal document, paid API, or AI API integration was introduced. Local HTML reading aids and downloaded pages remained in ignored `work/` scratch space; the committed application contains only curated short excerpts and structured records. Source retrieval does not run when the application is opened.

## Source selection

Official product, B2B feature, pricing and assistant pages were selected to address ten dimensions: overview, audience, positioning, value proposition, core features, AI, pricing/packaging, integrations, customer proof, and differentiation. Product statements are not independently tested. Quantified ROI, uptime, speed, conversion and superiority claims were deliberately excluded from conclusions without independent validation.

Ten distinct requested URLs support sixteen granular evidence records. Multiple records from one page identify different passages, not independent corroboration. Old requested URLs can redirect to current canonical pages; the register preserves the exact requested URL and notes known redirects. It does not claim that multiple records constitute multiple independent sources.

## Evidence requirements

Each researched record contains a stable ID, source title, company, exact source URL, retrieval date, publication date when reliably available, supporting excerpt, claim supported, evidence limitations, source type and verification status. Comparison fields and strategic records link to these IDs.

Source titles match the retrieved page title; record IDs and supported-claim descriptions identify passage context. Ellipses join excerpts from sections of the same page, without implying the omitted text was absent. One Salesforce customer-logo observation uses the image’s alt text and is explicitly labelled as logo evidence, not a customer interview or performance result.

Salesforce’s B2B product-page JSON-LD identifies publication on 22 November 2024 and modification on 2 October 2026. Its publication date is retained in the applicable records. Other selected pages did not reliably disclose publication dates. Adobe CMS component timestamps and `cardDate` fields were not assumed to represent page publication. Copyright-year/footer dates are not publication dates.

## Trust taxonomy

- **Source-backed observation:** what a public page explicitly lists, such as “contact pricing.” This is not independent truth verification.
- **Vendor claim:** capability, promise or customer proof asserted by the company. Testimonials remain vendor-published anecdotes.
- **Source-reviewed:** the coding assistant reviewed a passage and mapped it to a claim. This is not human review, a product test or an independent audit.
- **Human-verified:** reserved for an actual human reviewer with recorded identity, review date, method and notes. No current record has this status; the code never promotes collected data automatically.
- **Strategic interpretation / recommendation:** a reasoned inference or proposed action with cited observations. It is not a verified fact or validated market opportunity.
- **Unknown:** no adequate support within the selected source set. It is not proof of absence.
- **Conflicting:** available statements disagree. No genuine researched conflict is asserted in this case study; the separate synthetic demo demonstrates one.
- **Synthetic:** invented records in a different project. They cannot be inserted into the researched project’s evidence or claims.

## Normalization and limits

Company-specific pricing terms were preserved without currency conversion or total-cost ranking. Shopify served INR pricing; billing states in flattened text were not used to infer an amount-to-term mapping. Adobe SaaS, PaaS and Optimizer are not treated as interchangeable packages. BigCommerce small-business pricing is not substituted for B2B/enterprise pricing. Salesforce’s published GMV approach is not converted into a guessed percentage.

The benchmark has forty fields: thirty-four supported and six unknown. Coverage counts supported fields divided by all fields; vendor assertions can be source-supported without being independently verified. It is not an accuracy or product-quality score.

This is a finite public-material review, not an exhaustive documentation search. No complete legal entitlement, current quote, configured-system test, customer outcome study or buyer interview was performed. Pages can change after retrieval, and full-page archives are not distributed with the application. A human reviewer should recheck sources before using findings in external sales materials.

## Ingestion and reproducibility

`src/data/commerce.ts` contains curated records. The shared validator requires origin separation, reference integrity, company ownership, dates, public HTTPS links, review metadata and aligned comparison dimensions. It rejects synthetic source domains in research, unsupported human-verification claims, and resolved claims resting only on sources marked as requiring verification. It does not prove that arbitrary supplied human-review metadata is truthful; review remains a human governance responsibility.

Run `npm run docs:research` to regenerate the source register and full Markdown report from local validated data. The script renders local records only; it does not retrieve websites. Unit tests and browser tests cover these contracts and project switching. A future ingestion adapter can use the same validator; no upload or live ingestion endpoint is included.
