# Model selection and API pricing assessment

Official OpenAI documentation was retrieved **9 December 2026**. This assessment uses those live documents, not remembered prices. Prices, availability and model aliases can change. **ChatGPT and Codex subscriptions do not include this project's API billing.** No paid account, credits or API requests were activated during implementation.

## Recommendation

Start with **`gpt-6-luna`** for a low-cost, evidence-only portfolio evaluation. Its official model page lists Responses API and Structured Outputs support, a 1,050,000-token context window and 128,000-token maximum output. The application deliberately imposes much smaller caps: 20,000 input tokens and 8,000 output tokens by default. It sets reasoning effort to `none` and disables tools.

| Current official model | Standard input / 1M tokens | Standard output / 1M tokens | Assessment                                                                    |
| ---------------------- | -------------------------: | --------------------------: | ----------------------------------------------------------------------------- |
| GPT-6 Luna             |                      $0.10 |                       $0.50 | Economical first evaluation candidate for focused structured analysis         |
| GPT-6.1 Terra          |                      $1.00 |                       $5.00 | More expensive alternative to evaluate if needed                              |
| GPT-6.2 Sol            |                      $2.00 |                      $10.00 | Broader everyday-work model; higher portfolio cost                            |
| GPT-6.2 Astra          |                      $8.00 |                      $40.00 | Highest-cost option in this comparison; unnecessary before quality evaluation |

This is a cost/capability recommendation, **not a measured quality ranking**. No real model output has been evaluated. Test citation accuracy, useful PMM reasoning, uncertainty, injection resistance, completion rates and latency before choosing a live model. Only Luna is implemented in the server allowlist; clients cannot change it.

## Illustrative generation costs

Formula: `(input tokens × $0.10 + output tokens × $0.50) / 1,000,000`.

| Example                               | Estimated standard generation cost |
| ------------------------------------- | ---------------------------------: |
| 10,000 input + 3,000 output           |                            $0.0025 |
| 20,000 input + 8,000 output           |                            $0.0060 |
| 100 runs at the second example size   |                              $0.60 |
| 1,000 runs at the second example size |                              $6.00 |

These are USD examples, not actual usage or promises. Input includes system instructions, company context, evidence and JSON schema. Output includes any billed reasoning/output tokens. Cache writes, regional premiums, failed/cancelled requests, taxes and provider pricing changes can affect invoices. No search/tool charges are expected because tools are disabled; no hosting is purchased. Cached-input savings are not assumed. OpenAI's token-count endpoint is called before generation once live mode is approved; it also sends the supplied data to OpenAI.

The application's **accounting rates are deliberately higher**: $0.15/M input and $0.625/M output, giving a default maximum reservation of **$0.008** for 20,000/8,000 tokens. These cover the documented cache-write and regional premiums with headroom at the reviewed prices. The example per-run ceiling is $0.01 and monthly ceiling $1.00, both inactive while live mode is disabled. Actual successful runs reconcile to these conservative rates, not an exact invoice. Uncertain outcomes retain the whole reservation.

Pricing is date-gated: requests after **8 January 2027** fail closed until a developer reviews and updates the server's pricing assumptions and tests. A model alias is not a pinned snapshot. Account-level charges, other applications, unexpected vendor changes, taxes and administrator ledger resets are outside this local ledger's guarantee.

## Official sources

All retrieved 9 December 2026:

- [GPT-6 Luna model, features and pricing](https://developers.openai.com/api/docs/models/gpt-6-luna)
- [Model catalog and alternatives](https://developers.openai.com/api/docs/models)
- [API pricing](https://developers.openai.com/api/docs/pricing)
- [Structured Outputs](https://developers.openai.com/api/docs/guides/structured-outputs)
- [Responses API create reference](https://developers.openai.com/api/reference/resources/responses/methods/create)
- [Counting tokens, including formatting and schemas](https://developers.openai.com/api/docs/guides/token-counting)

The model page explicitly lists Structured Outputs as supported. The implementation uses the REST format described by the Responses/Structured Outputs guides. Mocked tests validate the adapter's contract; only a separately approved live smoke test can establish access and provider compatibility for the owner's actual API account.
