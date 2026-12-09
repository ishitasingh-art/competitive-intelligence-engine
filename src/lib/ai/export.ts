import { validateRequest, type AnalysisRequest } from './input.ts';
import { analysisSections, validateAnalysis, type AnalysisResult } from './output.ts';
export function escapeMarkdown(text: string) {
  return text.replace(/[\\`*_{}[\]<>#!|]/g, '\\$&').replace(/\r/g, '');
}
const quote = (text: string) =>
  text
    .split('\n')
    .map((line) => `> ${escapeMarkdown(line)}`)
    .join('\n');
function checked(request: AnalysisRequest, result: AnalysisResult) {
  const input = validateRequest(request);
  return { input, output: validateAnalysis(result, input, result.providerId, result.mode) };
}
export function exportAnalysisMarkdown(request: AnalysisRequest, result: AnalysisResult) {
  const { input, output } = checked(request, result);
  const p = input.project;
  const simulated = output.mode === 'simulated';
  const label = simulated ? 'SIMULATED' : 'AI-GENERATED · UNVERIFIED';
  return [
    `# MarketLens AI — ${label} analysis`,
    simulated
      ? '> Deterministic mock output. No AI model, API call, website collection, factual verification or human review was performed. Supplied evidence is untrusted. Proposed actions are hypotheses, not facts or validated demand.'
      : '> Model-generated analysis from supplied untrusted evidence. No websites were collected and no factual verification or human review was performed. Interpretations and proposed actions are hypotheses, not validated facts or demand.',
    `Provider: ${output.providerId}\n\nMode: ${label} · Schema version: 1`,
    '## User-defined project context — not collected research',
    `Product: ${escapeMarkdown(p.product.name)}\n\nWebsite reference only: ${escapeMarkdown(p.product.website)}\n\nDescription:\n${quote(p.product.description)}\n\nTarget customer:\n${quote(p.targetCustomer)}\n\nResearch objective:\n${quote(p.researchObjective)}`,
    ...p.competitors.map(
      (c) =>
        `Competitor: ${escapeMarkdown(c.name)} — website reference only: ${escapeMarkdown(c.website)}`,
    ),
    ...analysisSections.flatMap(([key, title]) => [
      `## ${title} — ${label}`,
      ...(output[key].length
        ? output[key].map((item) =>
            [
              `### ${escapeMarkdown(item.title)}`,
              `Classification: ${item.classification}\n\nStatus: ${item.status}\n\nConfidence: ${item.confidence} — ${escapeMarkdown(item.confidenceRationale)}`,
              quote(item.statement),
              `Evidence IDs: ${item.evidenceIds.join(', ') || 'None — unknown'}`,
              ...item.quotes.map(
                (q) => `Untrusted supplied excerpt (${q.evidenceId}):\n${quote(q.text)}`,
              ),
              `Assumptions:\n${item.assumptions.map((t) => `- ${escapeMarkdown(t)}`).join('\n')}`,
              `Known limitations:\n${item.limitations.map((t) => `- ${escapeMarkdown(t)}`).join('\n')}`,
              ...('validationStep' in item
                ? [`Validation step: ${escapeMarkdown(item.validationStep)}`]
                : []),
              ...('discoveryQuestions' in item
                ? [
                    `Where we win: ${escapeMarkdown(item.whereWeWin)}\n\nWhere we may lose: ${escapeMarkdown(item.whereWeMayLose)}\n\nDiscovery questions:\n${item.discoveryQuestions.map((q) => `- ${escapeMarkdown(q)}`).join('\n')}`,
                  ]
                : []),
              ...('action' in item
                ? [
                    `Target audience: ${escapeMarkdown(item.targetAudience)}\n\nProposed action: ${escapeMarkdown(item.action)}\n\nSuggested experiment: ${escapeMarkdown(item.experiment)}\n\nProposed success metric: ${escapeMarkdown(item.successMetric)}`,
                  ]
                : []),
            ].join('\n\n'),
          )
        : ['Unknown: no supplied observations. No company facts were inferred.']),
    ]),
    '## Evidence register — USER INPUT, NOT VERIFIED',
    ...input.evidence.map(
      (e) =>
        `### ${e.id}\n\nCompany: ${escapeMarkdown(e.company)}\n\nExact supplied URL (not fetched): ${escapeMarkdown(e.sourceUrl)}\n\nSource title: ${escapeMarkdown(e.sourceTitle)}\n\nObservation date supplied by user: ${e.observationDate}\n\nPublication date supplied by user: ${e.publicationDate || 'Unknown'}\n\nSource type: ${e.sourceType}\n\nUser-provided verification label: ${e.verificationStatus} (not human verified)\n\nUntrusted excerpt:\n${quote(e.excerpt)}`,
    ),
    '## Attribution',
    'MarketLens AI builds on bonus414/ai-competitor-toolkit, MIT, Copyright (c) 2025 bonus414. No vendor endorsement is implied.',
  ].join('\n\n');
}
export function exportAnalysisJson(request: AnalysisRequest, result: AnalysisResult) {
  const { input, output } = checked(request, result);
  return JSON.stringify(
    {
      kind:
        output.mode === 'simulated' ? 'marketlens-simulated-analysis' : 'marketlens-ai-analysis',
      schemaVersion: 1,
      simulated: output.mode === 'simulated',
      notice:
        output.mode === 'simulated'
          ? 'Untrusted user evidence and deterministic mock analysis. No sources were collected, no model ran and no facts were verified.'
          : 'Model-generated analysis from supplied untrusted evidence. No sources were collected and no facts were verified. Interpretations require review.',
      request: input,
      analysis: output,
    },
    null,
    2,
  );
}
export function downloadText(filename: string, text: string, mime: string) {
  const url = URL.createObjectURL(new Blob([text], { type: mime }));
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  document.body.append(anchor);
  anchor.click();
  anchor.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
