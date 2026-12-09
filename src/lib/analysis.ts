import type { Competitor, DemoProject } from './models';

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
export function formatDate(date: string) {
  return new Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(`${date}T00:00:00Z`));
}
export function filterEvidence(project: DemoProject, query: string) {
  const text = query.trim().toLowerCase();
  return project.evidence.filter((e) =>
    `${e.id} ${e.title} ${e.excerpt} ${e.url} ${project.competitors.find((c) => c.id === e.competitorId)?.name}`
      .toLowerCase()
      .includes(text),
  );
}
export function demoReport(project: DemoProject) {
  return [
    '# MarketLens AI — Synthetic demonstration report',
    '> ALL companies, claims, source URLs, excerpts, dates and recommendations in this report are fictional. No live research or AI generation was performed. .example URLs are non-working demonstration identifiers.',
    `Project: ${project.name}\nFictional snapshot date: ${project.snapshotDate}`,
    '## Executive summary (synthetic interpretation)',
    project.summary,
    '## Benchmarking (synthetic data)',
    ...project.competitors.map(
      (c) =>
        `### ${c.name}${c.role === 'baseline' ? ' (our baseline)' : ''}\n${c.claims.map((claim) => `- ${claim.label}: ${claim.value} [${claim.kind}; ${claim.status}] Sources: ${claim.evidenceIds.join(', ') || 'None'}`).join('\n')}`,
    ),
    '## Positioning (synthetic interpretation)',
    ...project.competitors.map(
      (c) =>
        `### ${c.name}\nHeadline: “${c.headline}”\nAudience: ${c.audience}\nThemes: ${c.themes.join(', ')}\nStrength: ${c.strength}\nWatchout: ${c.watchout}\nSources: ${c.evidenceIds.join(', ')}`,
    ),
    '## Opportunity hypotheses (not validated demand)',
    ...project.opportunities.map(
      (o) =>
        `### ${o.title}\n${o.description}\nConfidence: ${o.confidence} — ${o.confidenceRationale}\nAssumption: ${o.assumption}\nValidation: ${o.validation}\nSources: ${o.evidenceIds.join(', ')}`,
    ),
    '## Sales battlecards (synthetic strategic recommendations)',
    ...project.battlecards.map(
      (b) =>
        `### ${project.competitors.find((c) => c.id === b.competitorId)?.name}\n${b.summary}\nWhere we win: ${b.wins.join('; ')}\nWhere we may lose: ${b.losses.join('; ')}\n${b.objections.map((o) => `Objection: ${o.question}\nSuggested response: ${o.answer}`).join('\n')}\nDiscovery: ${b.discovery.join('; ')}\nPositioning: ${b.statement}\nSources: ${b.evidenceIds.join(', ')}`,
    ),
    '## GTM recommendations (synthetic strategic recommendations)',
    ...project.recommendations.map(
      (r) =>
        `### ${r.priority}: ${r.title}\nRationale: ${r.rationale}\nAction: ${r.action}\nExperiment: ${r.experiment}\nProposed success metric (not an achieved result): ${r.metric}\nSources: ${r.evidenceIds.join(', ')}`,
    ),
    '## Evidence appendix — entirely synthetic',
    ...project.evidence.map(
      (e) =>
        `### ${e.id}: ${e.title}\nMock URL: ${e.url}\nFictional research date: ${e.researchDate}\nFictional publication date: ${e.publishedDate || 'Unknown'}\nInvented excerpt: “${e.excerpt}”\nNote: ${e.note}`,
    ),
    '## Attribution',
    'Based on bonus414/ai-competitor-toolkit (MIT). Copyright (c) 2025 bonus414. MarketLens AI Phase 2 is a static demonstration.',
  ].join('\n\n');
}
