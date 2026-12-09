# Evidence input guide

> Historical Phase 4A baseline. Phase 4B adds a disabled real-provider backend and browser draft persistence; see [current architecture](LIVE-AI-ARCHITECTURE.md) and [configuration](API-CONFIGURATION.md).

## Start a project

Run MarketLens AI and choose **AI Research Workspace · Local simulation** from the project selector, or **AI Research Workspace** in the sidebar.

Enter the product name, public HTTPS website, description, target customer and research objective. Add up to three competitors. You can also start with only the primary product. Choose **Create research project**.

These entries are user-defined context, not verified research. Entering a website does not fetch it, establish ownership, or imply its content was analysed.

## Add a source manually

Choose a company from your project, then enter:

- **Source title:** the page or document’s title.
- **Exact source URL:** a public HTTPS address without embedded credentials or local/IP hosts.
- **Supporting excerpt:** the actual relevant passage, up to 4,000 characters. Use public material or clearly labelled synthetic test text; do not paste credentials or confidential information.
- **Observation date:** the date you retrieved or observed the material. The initial date uses the current day in Asia/Kolkata; adjust it to the real source date.
- **Publication date:** optional; do not guess one from a copyright/footer date. It cannot be after the observation date.
- **Source type:** `product-page`, `pricing-page`, `documentation`, `messaging`, `customer-proof`, `user-notes`, or `other`.
- **Verification label:** `unverified`, `vendor-claim`, or `requires-verification`.

Select **Add evidence record**. The source appears in the register with an ID such as `EV-001`. Select **Review EV-001** to inspect the complete supplied metadata and passage. A vendor label is your attribution, not independent verification.

Source dates, authorship and the passage’s authenticity cannot be verified by this local workflow. No input is automatically human-verified, even if it looks like an official website quote. Private systems are not accessed.

## Import structured JSON

Expand **Import evidence JSON**. Download the template, fill it, and paste the JSON or load a local `.json` file. Loading a file only puts it in the editor for review; click **Import JSON records** to validate and add it.

The envelope must have `schemaVersion: 1` and an `evidence` array. Company names must match the current project (case is normalized). Do not supply IDs; the application generates them. Optional `publicationDate` can be omitted or `null`. Other fields are required; unknown fields are rejected.

The following is an **illustrative test record**, not a fetched source or factual company claim. It assumes you created a fictional product named AsterDesk with website `https://example.com/aster`. Replace it with actual public source material for real research.

```json
{
  "schemaVersion": 1,
  "evidence": [
    {
      "company": "AsterDesk",
      "sourceUrl": "https://example.com/illustrative-source",
      "sourceTitle": "Illustrative test note — not collected research",
      "excerpt": "Synthetic test passage: a hypothetical product description for exploring the mock workflow.",
      "observationDate": "2026-12-09",
      "publicationDate": null,
      "sourceType": "user-notes",
      "verificationStatus": "unverified"
    }
  ]
}
```

**Limits:** 200,000 UTF-8 bytes per JSON import, 40 records per project, 4,000 characters per excerpt and 40,000 total excerpt characters. Observation dates cannot be in the future. Publication dates cannot follow observation dates.

Imports are all-or-nothing. A duplicate company + normalized URL + whitespace/case-normalized excerpt is rejected even if the supplied date changes. Distinct passages from the same URL are permitted. IDs are unique in the current register. Fields such as `humanReview` or a `human-verified` status are rejected rather than trusted or silently upgraded.

## Run the simulation

Choose **Run simulated analysis**. You can run with no evidence to inspect unknown states. Without excerpts the provider does not infer facts from product descriptions, company names or URLs.

With evidence, the mock quotes the text, groups records for review and proposes limited validation steps. Product/documentation/user-note records inform the feature-review section; product/messaging records inform the messaging-review section. A pricing-only record does not establish messaging. Positioning needs passages for at least two companies; a competitor battlecard needs passages for both the primary product and that competitor.

Use the seven category buttons to inspect observations, comparisons, messaging, positioning/opportunity hypotheses, battlecards and GTM recommendations. Each item includes confidence rationale, assumptions, limitations and evidence references. Select an evidence ID to review the original supplied record.

The mock is not an LLM, contradiction detector, feature extractor or market-demand validator. “Low confidence” does not establish statistical accuracy. Quoted input can still be false, incomplete, malicious or misattributed.

## Correct, export or discard

Removing/adding evidence clears prior analysis so stale citations cannot be exported. To replace a record, remove it and add the corrected version. To change product/company context, choose **Start new project** and explicitly confirm **Discard current draft**.

Export **simulated Markdown** for a readable report or **simulated JSON** for the full request/result bundle. Exports include your supplied text and trust labels; review before sharing. Markdown escapes untrusted markup. Analysis JSON is not directly importable as an evidence batch or restorable draft in this release.

Drafts remain in memory when switching to a curated workspace, but refreshing closes the session and clears them. There is no browser-storage or server backup. Save exports before refreshing. The original synthetic demo and Salesforce case study cannot be overwritten by this workflow.
