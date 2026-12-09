# Phase 2 architecture and trust model

## Static by design

The browser loads a React application and a local synthetic dataset. There is no server-side application, database, background process, authentication, tracking, or API connection. Vite's development server is only a development tool. A production build emits static assets in `dist/`.

All source records are local. React escapes strings before display. No competitor content is inserted as raw HTML. No `.example` mock source is navigated to or fetched. There are no stored browser credentials or local-storage requirements.

Hash routes isolate navigation from the hosting server. Changing a module preserves a shareable route; a refresh reloads the same module. Individual filters, project selection and battlecard tabs reset on refresh (except a competitor explicitly passed in the battlecard hash query).

## Data model

`DemoProject` owns:

- A baseline product (a competitor-shaped record with `role: baseline`) and three competitor records.
- Structured comparison claims with an evidence list, claim kind, support status, and explicit synthetic origin.
- Evidence records containing a company owner, mock source URL, supporting excerpt, fictional research date, optional publication date, source category, and caveats.
- Positioning data, narratives, and qualitative assessments.
- Opportunity hypotheses with assumptions, confidence rationales and validation plans.
- Battlecards that explicitly acknowledge where the baseline may lose or evidence is insufficient.
- GTM recommendations with editorial priority and effort, rationale, action, experiment, proposed metric and source references.

`validateProject` checks structure, synthetic flags, reserved mock domains, unique IDs, baseline ownership, source ownership, dates, references and battlecard coverage. A supported field cannot have an empty source list. A synthetic field cannot be human verified. Unknown and conflicting states cannot be silently relabelled as supported.

The same validated project powers the interface and Markdown export so their evidence references remain consistent.

## Completeness and confidence

Coverage is supported benchmark fields divided by total benchmark fields. Here that is 23/28 = 82%. Unknown and conflicting fields are excluded from the numerator. Evidence coverage does not measure factual accuracy, independent verification, implementation quality, or market attractiveness.

An editorial confidence label is accompanied by an explanation of what evidence exists and what is missing. No probability or statistically estimated market size is implied. Positioning coordinates are subjective illustrations and are explicitly labelled accordingly.

## Future real-world research boundary

The demo schema deliberately requires `synthetic: true`; it cannot accidentally accept live facts under synthetic labels or claim synthetic information is verified. Do not simply change this flag to introduce real data.

A later, approved phase should introduce an origin-discriminated union such as `DemoProject | ResearchedProject`, reusing the company, claim, opportunity and recommendation concepts. The researched-project validator must require actual retrieval timestamps, exact public URLs, excerpts, source attribution, and review metadata for human verification. Live records need security controls for collection, provenance validation, stale evidence, conflicting claims, unknowns, and access restrictions.

An initial real-world case study could be manually researched from public sources and bundled statically, retaining zero runtime API cost. That would not require a database or worker. Add a backend only when a separately approved live-research feature requires protected API credentials and controlled URL fetching.

The future commerce workspace currently contains company names only: Salesforce Commerce Cloud, Shopify Plus, Adobe Commerce, BigCommerce. No factual analysis of them has been performed.

## Visual and interaction design

The application uses a light neutral workspace, navy text, indigo actions, restrained borders, shared cards and badges, and local system fonts. The sidebar persists on desktop and becomes a toggled navigation drawer on mobile. Comparison tables scroll within their own region rather than widening the page. The evidence and trust viewers use native modal dialogs for focus containment, Escape handling, and focus restoration.

Loading and import-error states handle unavailable application assets. A reload-based retry recovers a failed dynamic import (which browsers otherwise cache as rejected). A render-error boundary provides a fallback for unexpected view errors. Empty datasets are represented as explicit project states rather than fabricated records.

The Markdown export is a local Blob download, prefixed with a prominent synthetic disclaimer and including every module plus an evidence appendix. It never contacts a service.

## Deployment and cost

The demo has no usage-based API costs or infrastructure dependencies. It can be served from a static host with a free tier, subject to host terms and limits. Vite uses relative asset paths, and hash navigation avoids route rewrite configuration. Subpath hosting is compatible with the generated assets. No public deployment is performed in Phase 2.

The development server binds to `0.0.0.0` to support Cloud previews. It is not a hardened production server. Use static build output for eventual public deployment.
