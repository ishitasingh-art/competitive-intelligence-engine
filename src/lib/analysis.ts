import type { Competitor, Project } from './models';

export function completeness(competitors: Competitor[]) {
  const claims = competitors.flatMap((c) => c.claims);
  const supported = claims.filter((c) => c.status === 'supported').length;
  return {
    supported,
    total: claims.length,
    percent: claims.length ? Math.round((supported / claims.length) * 100) : 0,
    unknown: claims.filter((c) => c.status === 'unknown').length,
    conflicting: claims.filter((c) => c.status === 'conflicting').length,
  };
}
// Formatting is shared across many source labels; retain the exact UTC/locale contract.
const dateFormatter = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
});
export function formatDate(date: string) {
  return dateFormatter.format(new Date(`${date}T00:00:00Z`));
}
export function filterEvidence(project: Project, query: string) {
  const text = query.trim().toLowerCase();
  return project.evidence.filter((e) =>
    `${e.id} ${e.title} ${e.excerpt} ${e.url} ${e.note} ${e.company || ''} ${e.claimSupported || ''} ${project.competitors.find((c) => c.id === e.competitorId)?.name}`
      .toLowerCase()
      .includes(text),
  );
}
export function projectReport(project: Project) {
  return [
    project.synthetic
      ? '# MarketLens AI — Synthetic demonstration report'
      : '# MarketLens AI — B2B commerce public-source case study',
    project.synthetic
      ? '> ALL companies, claims, source URLs, excerpts, dates and recommendations in this report are fictional. No live research or AI generation was performed. .example URLs are non-working demonstration identifiers.'
      : '> Independent portfolio research. Vendor-described capabilities and testimonials are not independently tested facts. No human verification has occurred. Strategy is interpretation; opportunities are hypotheses. No live application research or AI API calls were performed.',
    `Project: ${project.name}\n${project.synthetic ? 'Fictional snapshot date' : 'Retrieval date'}: ${project.snapshotDate}`,
    project.synthetic
      ? '## Executive summary (synthetic interpretation)'
      : '## Executive summary (strategic interpretation)',
    project.summary,
    project.synthetic
      ? '## Benchmarking (synthetic data)'
      : '## Benchmarking (vendor-described observations)',
    ...project.competitors.map(
      (c) =>
        `### ${c.name}${c.role === 'baseline' ? ' (our baseline)' : ''}\n${c.claims.map((claim) => `- ${claim.label}: ${claim.value} [${claim.kind}; ${claim.status}] Sources: ${claim.evidenceIds.join(', ') || 'None'}`).join('\n')}`,
    ),
    project.synthetic
      ? '## Positioning (synthetic interpretation)'
      : '## Positioning (editorial interpretation)',
    ...project.competitors.map(
      (c) =>
        `### ${c.name}\nHeadline: “${c.headline}”\nAudience: ${c.audience}\nThemes: ${c.themes.join(', ')}\nStrength: ${c.strength}\nWatchout: ${c.watchout}\nSources: ${c.evidenceIds.join(', ')}`,
    ),
    ...(project.positioningMethodology
      ? [
          '## Positioning methodology',
          project.positioningMethodology,
          ...project.competitors.map((c) => `${c.name}: ${c.positioningRationale}`),
        ]
      : []),
    '## Opportunity hypotheses (not validated demand)',
    ...project.opportunities.map(
      (o) =>
        `### ${o.title}\n${o.description}\nConfidence: ${o.confidence} — ${o.confidenceRationale}\nAssumption: ${o.assumption}\nValidation: ${o.validation}\nSources: ${o.evidenceIds.join(', ')}`,
    ),
    project.synthetic
      ? '## Sales battlecards (synthetic strategic recommendations)'
      : '## Sales battlecards (strategic interpretations)',
    ...project.battlecards.map(
      (b) =>
        `### ${project.competitors.find((c) => c.id === b.competitorId)?.name}\n${b.summary}\nWhere we win: ${b.wins.join('; ')}\nWhere we may lose: ${b.losses.join('; ')}\n${b.objections.map((o) => `Objection: ${o.question}\nSuggested response: ${o.answer}`).join('\n')}\nDiscovery: ${b.discovery.join('; ')}\nPositioning: ${b.statement}\nSources: ${b.evidenceIds.join(', ')}`,
    ),
    project.synthetic
      ? '## GTM recommendations (synthetic strategic recommendations)'
      : '## GTM recommendations (strategic recommendations)',
    ...project.recommendations.map(
      (r) =>
        `### ${r.priority}: ${r.title}\nRationale: ${r.rationale}\nTarget audience: ${r.targetAudience || 'Demo baseline buyers'}\nAction: ${r.action}\nExperiment: ${r.experiment}\nProposed success metric (not an achieved result): ${r.metric}\nSources: ${r.evidenceIds.join(', ')}`,
    ),
    project.synthetic
      ? '## Evidence appendix — entirely synthetic'
      : '## Evidence and source register — not human-verified',
    ...project.evidence.map(
      (e) =>
        `### ${e.id}: ${e.title}\n${project.synthetic ? 'Mock URL' : 'Exact public source URL'}: ${e.url}\n${project.synthetic ? 'Fictional research date' : 'Retrieval date'}: ${e.researchDate}\nPublication date: ${e.publishedDate || 'Unknown'}\n${project.synthetic ? 'Invented excerpt' : 'Supporting excerpt'}: “${e.excerpt}”\nCompany: ${e.company || 'Synthetic company'}\nClaim supported: ${e.claimSupported || 'Fictional demonstration claim'}\nVerification status: ${e.verificationStatus}\nEvidence limitations: ${e.note}`,
    ),
    ...(project.researchLimitations
      ? ['## Research limitations', ...project.researchLimitations.map((l) => `- ${l}`)]
      : []),
    '## Attribution',
    'Based on bonus414/ai-competitor-toolkit (MIT). Copyright (c) 2025 bonus414. MarketLens AI is a static portfolio application.',
  ].join('\n\n');
}

// Backward-compatible export for the original synthetic report callers.
export const demoReport = projectReport;
