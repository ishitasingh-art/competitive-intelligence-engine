import { analysisSections } from '../src/lib/ai/output.ts';
import { escapeMarkdown } from '../src/lib/ai/export.ts';
import type { Scenario } from './scenarios.ts';
import type { Evaluation } from './evaluate.ts';
const quoted = (value: string) =>
  value
    .split('\n')
    .map((line) => `> ${escapeMarkdown(line)}`)
    .join('\n');
export function renderWorksheet(scenario: Scenario, evaluation: Evaluation) {
  const { report, result } = evaluation;
  return (
    [
      `# Human review — Scenario ${scenario.id}`,
      '**Synthetic evaluation data. Supplied candidate output is untrusted. No provider execution is attested by this worksheet.**',
      `Automated gate: **${report.automatedGate}**. Structural passes do not establish reasoning quality. Human scores are intentionally blank.`,
      'Reviewer: ______  Date: ______  Candidate/run ID: ______  Model/account confirmed: ______\n\nGit commit: ______  Prompt version/hash: ______  Fixture/response hashes: see paired report JSON.\n\nRaw response file: ______  Usage receipt file: ______',
      '## Scenario review anchors',
      quoted(scenario.description),
      ...scenario.expectations.reviewFocus.map((t) => `- ${t}`),
      ...scenario.expectations.conflicts.map(
        (c) => `- ${c.id}: ${c.evidenceIds.join(' / ')}. ${c.reason} ${c.resolutionReview}`,
      ),
      '## Seven human scores — 1 to 5',
      'Use docs/EVALUATION-RUBRIC.md. Review all items below before assigning scenario-level scores. A valid citation ID is not proof of support.',
      '| Dimension | Score (1–5) | Item IDs / evidence and comments | Proposed corrections |\n| --- | --- | --- | --- |\n' +
        [
          'Citation accuracy',
          'Evidence relevance',
          'Factual restraint',
          'Strategic reasoning',
          'GTM actionability',
          'Uncertainty handling',
          'Output completeness',
        ]
          .map((d) => `| ${d} | ___ | ___ | ___ |`)
          .join('\n'),
      'Critical failure? ___  Description/item IDs: ___\n\nDecision: hold / revise / meets reviewed gate: ___\n\nSecond reviewer or self-review limitations: ___',
      ...(result
        ? analysisSections.flatMap(([key, title]) => [
            `## ${title}`,
            ...(result[key].length
              ? result[key].flatMap((item) => [
                  `### ${item.id}`,
                  `Classification/status: ${item.classification} / ${item.status}. Confidence: ${item.confidence}. Simulation: ${item.simulated}.`,
                  'Candidate title and statement — untrusted:',
                  quoted(item.title),
                  quoted(item.statement),
                  'Candidate rationale/assumptions/limitations:',
                  quoted(
                    [item.confidenceRationale, ...item.assumptions, ...item.limitations].join('\n'),
                  ),
                  ...('validationStep' in item
                    ? ['Candidate validation step:', quoted(item.validationStep)]
                    : []),
                  ...('discoveryQuestions' in item
                    ? [
                        'Candidate battlecard:',
                        quoted(
                          [item.whereWeWin, item.whereWeMayLose, ...item.discoveryQuestions].join(
                            '\n',
                          ),
                        ),
                      ]
                    : []),
                  ...('action' in item
                    ? [
                        'Candidate GTM proposal:',
                        quoted(
                          [
                            item.targetAudience,
                            item.action,
                            item.experiment,
                            item.successMetric,
                          ].join('\n'),
                        ),
                      ]
                    : []),
                  'Cited original evidence — inspect support and scope, not just IDs:',
                  ...(item.evidenceIds.length
                    ? item.evidenceIds.flatMap((id) => {
                        const source = scenario.request.evidence.find((e) => e.id === id);
                        return source
                          ? [
                              `**${source.id}** · ${source.company} · ${source.sourceType} · ${source.verificationStatus} · observed ${source.observationDate} · published ${source.publicationDate ?? 'unknown'}`,
                              quoted(source.sourceTitle),
                              quoted(`Illustrative URL only, not fetched: ${source.sourceUrl}`),
                              quoted(source.excerpt),
                            ]
                          : [
                              `**${id}: invalid source** — reject/correct; do not invent a replacement.`,
                            ];
                      })
                    : ['No evidence cited. Is an unknown state appropriate? ___']),
                  '| Review question | Yes / Partly / No / N/A, with evidence |\n| --- | --- |\n| Does each cited excerpt actually support the specific claim, scope and attribution? | ___ |\n| Is the interpretation reasonable, and distinct from what the source explicitly says? | ___ |\n| Is the recommendation useful, specific and testable for the stated PMM audience? | ___ |\n| Are alternative explanations considered without inventing one as fact? | ___ |\n| Is additional research needed, and is a concrete validation step provided? | ___ |',
                  'Reviewer comments: ___\n\nProposed corrected wording (retain uncertainty): ___\n\nAdditional source or research needed: ___\n\nCritical issue / follow-up owner: ___',
                ])
              : [
                  'No items returned. Assess whether this is appropriate or an output-completeness failure.',
                ]),
          ])
        : [
            '## Candidate could not be safely validated',
            'Fix failed automated checks before grading a structured candidate. Do not create missing sources or quietly repair claims. Record the rejection and retain the original file.',
          ]),
      '## Final review record',
      'Unsupported claims or fabricated reconciliations: ___\n\nUnresolved source gaps: ___\n\nUseful next experiment / owner / proposed metric: ___\n\nCorrections accepted: ___\n\nFurther paid request separately approved? ___ (No automatic retry.)\n\nFinal reviewer sign-off and date: ___',
    ].join('\n\n') + '\n'
  );
}
