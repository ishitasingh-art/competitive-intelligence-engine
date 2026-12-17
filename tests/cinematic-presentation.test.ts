import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, it, expect } from 'vitest';
import PresentationChapters, {
  type ChapterProps,
} from '../src/components/presentation/PresentationChapters';
import { commerceProject } from '../src/data/commerce';
import { demoProject } from '../src/data/demo';
import type { Project } from '../src/lib/models';
import { SyntheticContext } from '../src/lib/project-context';

function render(project: Project, chapter: number, extra: Partial<ChapterProps> = {}) {
  return renderToStaticMarkup(
    createElement(
      SyntheticContext.Provider,
      { value: project.synthetic },
      createElement(PresentationChapters, {
        project,
        chapter,
        company: project.competitors[0],
        onCompany: () => {},
        opportunityId: project.opportunities[0]?.id ?? '',
        onOpportunity: () => {},
        recommendationId: project.recommendations[0]?.id ?? '',
        onRecommendation: () => {},
        onEvidence: () => {},
        ...extra,
      }),
    ),
  );
}
function plain(html: string) {
  return html
    .replace(/<[^>]*>/g, ' ')
    .replace(/&#x27;/g, "'")
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"');
}

describe('presentation is a read-only view of stored research', () => {
  it('retains every opportunity assumption, confidence rationale and validation verbatim', () => {
    for (const project of [demoProject, commerceProject])
      for (const o of project.opportunities) {
        const text = plain(render(project, 3, { opportunityId: o.id }));
        for (const value of [
          o.title,
          o.description,
          o.confidenceRationale,
          o.assumption,
          o.validation,
          o.segment,
          o.impact,
        ])
          expect(text).toContain(value);
        expect(text).toContain(`${o.confidence} confidence`);
      }
  });
  it('retains actions, experiments, metrics and priorities without supplying missing audiences', () => {
    for (const project of [demoProject, commerceProject])
      for (const r of project.recommendations) {
        const text = plain(render(project, 4, { recommendationId: r.id }));
        for (const value of [
          r.action,
          r.rationale,
          r.experiment,
          r.metric,
          `${r.priority} priority`,
        ])
          expect(text).toContain(value);
        expect(text).toContain(r.targetAudience || 'Not supplied for this recommendation.');
        expect(text).toContain(
          'No individual confidence rating, assumption statement or impact estimate',
        );
      }
  });
  it('keeps source ownership, missing citations and unresolved conflict separate', () => {
    const html = render(demoProject, 5),
      text = plain(html);
    expect(text).toContain('Conflicting information');
    expect(text).toContain('Conflicting availability statements');
    expect(text).toContain('No supporting evidence');
    expect(text).toContain('Unknown');
    expect(html).toContain('Inspect openlane-account-pricing evidence');
  });
  it('shows explicit missing states instead of constructing substitute records', () => {
    const project = structuredClone(demoProject);
    project.competitors = [];
    project.opportunities = [];
    project.recommendations = [];
    for (const [chapter, message] of [
      [1, 'No company profiles are stored.'],
      [2, 'No company messaging is stored.'],
      [3, 'No opportunity hypotheses are stored.'],
      [4, 'No GTM recommendations are stored.'],
    ] as const)
      expect(plain(render(project, chapter))).toContain(message);
    expect(plain(render(project, 2))).not.toContain('B2B commerce, without the complexity.');
    expect(plain(render(project, 5))).toContain('No validation requirements are stored.');
  });
  it('renders all original researched limitations and proposed next steps', () => {
    const text = plain(render(commerceProject, 5));
    for (const limitation of commerceProject.researchLimitations!)
      expect(text).toContain(limitation);
    for (const o of commerceProject.opportunities) expect(text).toContain(o.validation);
    for (const r of commerceProject.recommendations) {
      expect(text).toContain(r.experiment);
      expect(text).toContain(r.metric);
    }
  });
  it('does not mutate any project or turn chapter order into analytical relationships', () => {
    for (const project of [demoProject, commerceProject]) {
      const before = JSON.stringify(project);
      for (let chapter = 0; chapter < 6; chapter++) render(project, chapter);
      expect(JSON.stringify(project)).toBe(before);
      expect(plain(render(project, 4))).toContain(
        'Adjacent chapters do not establish a causal relationship.',
      );
    }
  });
});
