import type { Project } from '../models';

// Only explicitly cited records; no links inferred from shared company or topic.
export function strategySources(project: Project, ids: string[]) {
  return ids.flatMap((id) => {
    const source = project.evidence.find((record) => record.id === id);
    return source ? [source] : [];
  });
}

export function recommendationAudience(record: Project['recommendations'][number]) {
  return record.targetAudience?.trim() ? record.targetAudience : null;
}
