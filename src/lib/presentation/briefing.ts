import type { Project } from '../models';

// Existing overview copy, moved out of the former view. These are fictional
// demonstration findings, not new research or an importance-ranking algorithm.
const demoFindings = [
  {
    title: 'Enterprise depth is a real evaluation question',
    body: 'Meridian’s demo includes quote approvals. Northstar’s support is unknown—confirm fit before promising parity.',
    evidenceIds: ['MD-01', 'NS-01'],
  },
  {
    title: 'Headline prices hide different cost structures',
    body: 'Annual billing, apps, usage, and implementation make entry prices unsuitable as a total-cost ranking.',
    evidenceIds: ['NS-02', 'CW-02', 'MD-02', 'OL-02'],
  },
];

export function briefingFindings(project: Project) {
  // Preserve authored source order and the original object values.
  return project.synthetic ? demoFindings : (project.overviewInsights ?? []);
}
