import { trustLabels, type Project } from '../models';
import { briefingFindings } from './briefing';

export function evidenceUses(project: Project, evidenceId: string) {
  const uses: { id: string; label: string; type: string }[] = [];
  const add = (id: string, label: string, type: string, ids: string[]) => {
    if (ids.includes(evidenceId)) uses.push({ id, label, type });
  };
  for (const company of project.competitors) {
    add(`company:${company.id}`, company.name, 'Company profile', company.evidenceIds);
    for (const claim of company.claims)
      add(
        `claim:${claim.id}`,
        `${company.name} · ${claim.label}`,
        project.synthetic ? `Synthetic · ${trustLabels[claim.kind]}` : trustLabels[claim.kind],
        claim.evidenceIds,
      );
  }
  add(
    'summary',
    'The landscape, at a glance',
    'Overview interpretation',
    project.summaryEvidenceIds ?? ['NS-01', 'CW-01', 'MD-01', 'OL-01'],
  );
  briefingFindings(project).forEach((finding, index) =>
    add(`finding:${index}`, finding.title, 'Briefing interpretation', finding.evidenceIds),
  );
  if (project.narrative)
    add(
      'narrative',
      project.narrative.title,
      'Positioning hypothesis',
      project.narrative.evidenceIds,
    );
  for (const item of project.opportunities)
    add(`opportunity:${item.id}`, item.title, 'Hypothesis', item.evidenceIds);
  for (const item of project.recommendations)
    add(`recommendation:${item.id}`, item.title, 'Recommendation', item.evidenceIds);
  for (const card of project.battlecards)
    add(
      `battlecard:${card.competitorId}`,
      `${project.competitors.find((c) => c.id === card.competitorId)?.name} battlecard`,
      'Sales interpretation',
      card.evidenceIds,
    );
  return uses;
}
