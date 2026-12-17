# Exact wording corrections

Only the following three strings change in `src/data/commerce.ts`; source formatting may reflow short function calls. Existing record IDs, reference arrays, labels, trust/status classifications and metadata remain unchanged.

## Shopify battlecard response

Question: **Is Shopify missing serious B2B capabilities?** References: SF-02, SF-03, SP-01, SP-02, SP-03. Direct workflow support: SP-01.

**Original**

> No such blanket claim is supported. Shopify describes company accounts, catalogs, quantity rules and review-before-fulfillment. Map the actual buying workflow and confirm plan, country and app requirements.

**Corrected**

> No such blanket claim is supported. Shopify describes company accounts, catalogs and review-before-fulfillment. Map the actual buying workflow and confirm plan, country and app requirements.

## Adobe — Integrations

Reference: AC-02.

**Original:** App Builder, API Mesh, webhooks and integration starter kits

**Corrected:** App Builder, API Mesh, webhooks and events

## Shopify — Account pricing

Reference: SP-01.

**Original:** Company-specific catalogs, pricing and terms described

**Corrected:** Customer-specific catalogs described

The generated `docs/COMMERCE-RESEARCH-REPORT.md` changes only the corresponding three lines. Exports generated from these records necessarily carry the same corrections. [Machine-readable changes](corrections.json) and [export before/after text](results/export-changes.txt) retain the exact contract. This is conservative excerpt alignment, not a finding that the removed vendor capabilities do not exist.
