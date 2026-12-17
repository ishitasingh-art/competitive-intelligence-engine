import type { Project } from '../models';

// A read-only projection of existing claim states; never infers a missing feature.
export function researchGaps(project: Project, companyId = 'all', state = 'all', query = '') {
  const term = query.trim().toLocaleLowerCase();
  return project.competitors
    .filter((company) => companyId === 'all' || company.id === companyId)
    .flatMap((company) =>
      company.claims
        .filter(
          (claim) => claim.status !== 'supported' && (state === 'all' || claim.status === state),
        )
        .filter(
          (claim) =>
            !term ||
            [company.name, claim.label, claim.value, claim.id, ...claim.evidenceIds]
              .join(' ')
              .toLocaleLowerCase()
              .includes(term),
        )
        .map((claim) => ({ company, claim })),
    );
}
