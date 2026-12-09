import { validateProject } from '../lib/models';

const source = (
  id: string,
  competitorId: string,
  title: string,
  path: string,
  kind: 'pricing' | 'product' | 'messaging' | 'proof',
  excerpt: string,
  note = 'Invented for this demonstration. This is not a retrieved page or a verified fact.',
) => ({
  id,
  competitorId,
  title,
  url: `https://${competitorId}.example/${path}`,
  kind,
  excerpt,
  note,
  researchDate: '2026-12-01',
  publishedDate: null,
  synthetic: true as const,
});
const claim = (
  owner: string,
  label: string,
  value: string,
  evidenceIds: string[],
  kind: 'source-backed' | 'vendor-claim' | 'unknown' | 'conflicting' = 'source-backed',
) => ({
  id: `${owner}-${label.toLowerCase().replaceAll(' ', '-')}`,
  label,
  value,
  evidenceIds,
  kind,
  status:
    kind === 'unknown'
      ? ('unknown' as const)
      : kind === 'conflicting'
        ? ('conflicting' as const)
        : ('supported' as const),
  synthetic: true as const,
});

export const demoProject = validateProject({
  id: 'commerce-demo',
  name: 'Commerce platform landscape',
  category: 'B2B commerce · Mid-market',
  synthetic: true,
  snapshotDate: '2026-12-01',
  productId: 'northstar',
  summary:
    'The demo landscape spans fast-launch storefronts, enterprise suites, and developer-first platforms. Northstar’s potential position is flexible B2B commerce without a lengthy implementation. That positioning is a hypothesis to test, not evidence of market demand.',
  evidence: [
    source(
      'NS-01',
      'northstar',
      'Northstar · Product overview',
      'platform',
      'product',
      'Northstar combines a visual storefront editor with a headless API, native account pricing, and customer self-service. Connect your ERP using the integration toolkit.',
    ),
    source(
      'NS-02',
      'northstar',
      'Northstar · Illustrative pricing',
      'pricing',
      'pricing',
      'Growth starts at $399 per month, billed monthly, per storefront. Standard B2B workflows are included. Additional ERP connector work is scoped separately.',
    ),
    source(
      'NS-03',
      'northstar',
      'Northstar · Homepage messaging',
      '',
      'messaging',
      'B2B commerce, without the complexity. Built for growing distributors that need flexible storefronts and practical self-service.',
    ),
    source(
      'CW-01',
      'cartwise',
      'Cartwise · Platform capabilities',
      'platform',
      'product',
      'Launch with a visual theme editor, packaged payments, and an app marketplace. B2B account pricing is available with the Business package.',
    ),
    source(
      'CW-02',
      'cartwise',
      'Cartwise · Illustrative pricing',
      'pricing',
      'pricing',
      'Business starts at $299 per month, billed annually, per storefront. App subscriptions are billed separately. Advanced B2B approval workflows require an add-on.',
    ),
    source(
      'CW-03',
      'cartwise',
      'Cartwise · Homepage messaging',
      '',
      'messaging',
      'Launch today. Grow tomorrow. The all-in-one commerce platform for ambitious brands moving from direct-to-consumer into wholesale.',
    ),
    source(
      'CW-04',
      'cartwise',
      'Cartwise · Customer story',
      'customers/sample-brand',
      'proof',
      'A fictional lifestyle brand describes launching a wholesale storefront with an agency partner. No implementation duration or independently measured result is provided.',
    ),
    source(
      'MD-01',
      'meridian',
      'Meridian · Suite overview',
      'platform',
      'product',
      'Unify multiple brands, regions, and purchasing entities. Native quote approvals, account contracts, and ERP orchestration support complex enterprise operations.',
    ),
    source(
      'MD-02',
      'meridian',
      'Meridian · Illustrative commercial terms',
      'pricing',
      'pricing',
      'Contact sales for an annual enterprise contract. Implementation is scoped with an accredited partner. Public list pricing is not provided.',
    ),
    source(
      'MD-03',
      'meridian',
      'Meridian · Homepage messaging',
      '',
      'messaging',
      'Orchestrate commerce at enterprise scale. Built for global operations with complex purchasing and governance requirements.',
    ),
    source(
      'MD-04',
      'meridian',
      'Meridian · Customer story',
      'customers/sample-distributor',
      'proof',
      'A fictional multinational distributor describes consolidating several regional storefronts. This is a vendor-authored example, not an independently validated outcome.',
    ),
    source(
      'OL-01',
      'openlane',
      'Openlane · Developer platform',
      'developers',
      'product',
      'Compose a custom commerce stack with public APIs, webhooks, and an extensible data model. Bring your preferred storefront and systems integrator.',
    ),
    source(
      'OL-02',
      'openlane',
      'Openlane · Illustrative pricing',
      'pricing',
      'pricing',
      'Platform starts at $199 per month, billed monthly, plus usage overages. Hosting, storefront development, and implementation services are not included.',
    ),
    source(
      'OL-03',
      'openlane',
      'Openlane · Homepage messaging',
      '',
      'messaging',
      'Your commerce. Your rules. An API-first foundation for engineering teams building differentiated buying experiences.',
    ),
    source(
      'OL-04',
      'openlane',
      'Openlane · Illustrative account guide',
      'guides/accounts',
      'product',
      'Account price lists are described as available in the account guide. The platform overview describes account price lists as an upcoming release.',
      'Intentional synthetic conflict: availability cannot be established from these invented statements.',
    ),
  ],
  competitors: [
    {
      id: 'northstar',
      name: 'Northstar Commerce',
      initials: 'N',
      color: 'indigo',
      role: 'baseline',
      archetype: 'The practical B2B platform',
      description: 'Flexible storefronts and native B2B workflows for growing distributors.',
      headline: 'B2B commerce, without the complexity.',
      audience: 'Growing distributors · 50–500 employees',
      themes: ['Practical flexibility', 'Customer self-service', 'Operational simplicity'],
      strength: 'A focused B2B story with both visual editing and API flexibility.',
      watchout: 'Customer outcomes and implementation speed still need proof.',
      evidenceIds: ['NS-01', 'NS-02', 'NS-03'],
      positioning: { selfServe: 67, flexibility: 68 },
      claims: [
        claim('northstar', 'Starting price', '$399 / month · billed monthly', ['NS-02']),
        claim('northstar', 'Primary ICP', 'Growing B2B distributors', ['NS-03']),
        claim('northstar', 'Storefront approach', 'Visual editor + headless API', ['NS-01']),
        claim('northstar', 'Account pricing', 'Included', ['NS-01']),
        claim('northstar', 'Approval workflows', 'Not found in demo evidence', [], 'unknown'),
        claim('northstar', 'Integrations', 'ERP integration toolkit', ['NS-01']),
        claim('northstar', 'Customer proof', 'Not available in demo evidence', [], 'unknown'),
      ],
    },
    {
      id: 'cartwise',
      name: 'Cartwise',
      initials: 'C',
      color: 'teal',
      role: 'competitor',
      archetype: 'The fast-launch platform',
      description: 'A packaged commerce experience for brands expanding into wholesale.',
      headline: 'Launch today. Grow tomorrow.',
      audience: 'DTC brands expanding into wholesale',
      themes: ['Ease of launch', 'All-in-one experience', 'Brand growth'],
      strength: 'A clear entry point and a packaged storefront experience.',
      watchout: 'Advanced B2B approvals require an add-on; total cost needs comparison.',
      evidenceIds: ['CW-01', 'CW-02', 'CW-03', 'CW-04'],
      positioning: { selfServe: 88, flexibility: 35 },
      claims: [
        claim('cartwise', 'Starting price', '$299 / month · billed annually', ['CW-02']),
        claim('cartwise', 'Primary ICP', 'Brands entering wholesale', ['CW-03']),
        claim('cartwise', 'Storefront approach', 'Visual themes + app marketplace', ['CW-01']),
        claim('cartwise', 'Account pricing', 'Business package', ['CW-01']),
        claim('cartwise', 'Approval workflows', 'Add-on required', ['CW-02']),
        claim('cartwise', 'Integrations', 'App marketplace; ERP depth unknown', ['CW-01']),
        claim(
          'cartwise',
          'Customer proof',
          'Vendor-authored brand story',
          ['CW-04'],
          'vendor-claim',
        ),
      ],
    },
    {
      id: 'meridian',
      name: 'Meridian Cloud',
      initials: 'M',
      color: 'amber',
      role: 'competitor',
      archetype: 'The enterprise suite',
      description: 'Multi-brand operations and sophisticated enterprise buying workflows.',
      headline: 'Orchestrate commerce at enterprise scale.',
      audience: 'Global enterprises · Complex buying entities',
      themes: ['Enterprise scale', 'Governance', 'Unified operations'],
      strength: 'A compelling story for complex purchasing and regional operations.',
      watchout:
        'Custom commercial terms and partner implementation introduce evaluation questions.',
      evidenceIds: ['MD-01', 'MD-02', 'MD-03', 'MD-04'],
      positioning: { selfServe: 22, flexibility: 73 },
      claims: [
        claim('meridian', 'Starting price', 'Contact sales · annual contract', ['MD-02']),
        claim('meridian', 'Primary ICP', 'Global enterprise operations', ['MD-03']),
        claim('meridian', 'Storefront approach', 'Multi-brand enterprise suite', ['MD-01']),
        claim('meridian', 'Account pricing', 'Native account contracts', ['MD-01']),
        claim('meridian', 'Approval workflows', 'Native quote approvals', ['MD-01']),
        claim('meridian', 'Integrations', 'ERP orchestration + partners', ['MD-01', 'MD-02']),
        claim(
          'meridian',
          'Customer proof',
          'Vendor-authored distributor story',
          ['MD-04'],
          'vendor-claim',
        ),
      ],
    },
    {
      id: 'openlane',
      name: 'Openlane Commerce',
      initials: 'O',
      color: 'rose',
      role: 'competitor',
      archetype: 'The composable foundation',
      description: 'An API-first platform for teams building a custom commerce stack.',
      headline: 'Your commerce. Your rules.',
      audience: 'Engineering-led commerce teams',
      themes: ['Developer control', 'Composability', 'Custom experiences'],
      strength: 'Clear API-first differentiation for teams with engineering capacity.',
      watchout: 'Implementation effort is unquantified and account pricing evidence conflicts.',
      evidenceIds: ['OL-01', 'OL-02', 'OL-03', 'OL-04'],
      positioning: { selfServe: 33, flexibility: 92 },
      claims: [
        claim('openlane', 'Starting price', '$199 / month + usage · billed monthly', ['OL-02']),
        claim('openlane', 'Primary ICP', 'Engineering-led teams', ['OL-03']),
        claim('openlane', 'Storefront approach', 'API-first; bring your storefront', ['OL-01']),
        claim(
          'openlane',
          'Account pricing',
          'Conflicting availability statements',
          ['OL-04'],
          'conflicting',
        ),
        claim('openlane', 'Approval workflows', 'Not found in demo evidence', [], 'unknown'),
        claim('openlane', 'Integrations', 'Public APIs + webhooks', ['OL-01']),
        claim('openlane', 'Customer proof', 'Not available in demo evidence', [], 'unknown'),
      ],
    },
  ],
  opportunities: [
    {
      id: 'OP-01',
      title: 'Own the practical middle ground',
      segment: 'Growing B2B distributors',
      description:
        'Test a position between packaged storefronts and enterprise implementation projects: B2B capability with manageable operational effort.',
      confidence: 'Moderate',
      confidenceRationale:
        'Three demo platform narratives support the contrast; there are no buyer interviews or willingness-to-pay data.',
      evidenceIds: ['NS-01', 'CW-02', 'MD-01', 'MD-02'],
      assumption: 'Mid-market buyers experience complexity as a meaningful buying barrier.',
      validation:
        'Interview 8–10 distributors about recent platform evaluations. Test the positioning against their actual selection criteria.',
      impact: 'Potential positioning focus',
    },
    {
      id: 'OP-02',
      title: 'Make total cost easier to understand',
      segment: 'Commercial and operations buyers',
      description:
        'Explore transparent cost scenarios that include platform subscriptions, apps, integration work, and implementation.',
      confidence: 'Moderate',
      confidenceRationale:
        'Demo pricing shows different cost structures, but no real quotes or comparable total-cost studies exist.',
      evidenceIds: ['NS-02', 'CW-02', 'MD-02', 'OL-02'],
      assumption: 'Buyers struggle to compare total cost across commercial models.',
      validation:
        'Run five buyer usability sessions on a clearly qualified cost worksheet. Do not infer competitor implementation costs.',
      impact: 'Potential evaluation advantage',
    },
    {
      id: 'OP-03',
      title: 'Prove flexibility without the build burden',
      segment: 'Lean commerce and IT teams',
      description:
        'Test whether a visual editor plus APIs resonates with teams that want control without maintaining a fully custom storefront.',
      confidence: 'Low',
      confidenceRationale:
        'Product descriptions suggest a contrast; actual implementation effort and customer outcomes are unknown.',
      evidenceIds: ['NS-01', 'OL-01', 'OL-02'],
      assumption: 'Lean teams value both storefront ownership and lower engineering dependency.',
      validation:
        'Prototype a common distributor workflow and compare task completion with five representative buyers.',
      impact: 'Potential product narrative',
    },
  ],
  recommendations: [
    {
      id: 'GTM-01',
      title: 'Lead with practical B2B commerce',
      category: 'Messaging',
      priority: 'P1',
      effort: 'Small',
      rationale:
        'The demo narratives cluster around launch speed, enterprise scale, and developer control. A focused distributor story offers a testable alternative.',
      action:
        'Draft a landing page for growing distributors. Pair the headline with specific workflows, not unproven speed or savings claims.',
      experiment:
        'Compare the focused message with the current generic message in moderated sessions with 8 target buyers.',
      metric: 'Proposed: 6 of 8 buyers correctly identify the intended audience and core benefit.',
      evidenceIds: ['NS-03', 'CW-03', 'MD-03', 'OL-03'],
    },
    {
      id: 'GTM-02',
      title: 'Equip sales for the implementation question',
      category: 'Enablement',
      priority: 'P1',
      effort: 'Small',
      rationale:
        'Different delivery models create meaningful discovery questions. We lack proof to promise faster implementations.',
      action:
        'Create a discovery guide covering ERP dependencies, approval requirements, internal capacity, and partner scope.',
      experiment:
        'Role-play the guide with three sellers and revise unclear questions before use with prospects.',
      metric:
        'Proposed: all role-plays surface implementation ownership and two critical dependencies.',
      evidenceIds: ['NS-01', 'MD-02', 'OL-01'],
    },
    {
      id: 'GTM-03',
      title: 'Publish a transparent evaluation worksheet',
      category: 'Content',
      priority: 'P2',
      effort: 'Medium',
      rationale:
        'Subscriptions are not directly comparable when billing terms, apps, usage and services differ.',
      action:
        'Build a buyer-owned worksheet with blank fields for actual quotes and explicit billing assumptions.',
      experiment: 'Ask five buyers to compare two fictional proposals using the worksheet.',
      metric:
        'Proposed: 4 of 5 buyers correctly identify the costs excluded from the base subscription.',
      evidenceIds: ['NS-02', 'CW-02', 'MD-02', 'OL-02'],
    },
    {
      id: 'GTM-04',
      title: 'Test a workflow-led distributor campaign',
      category: 'Campaign',
      priority: 'P2',
      effort: 'Medium',
      rationale:
        'A native B2B narrative needs concrete workflows and buyer language before investing in acquisition.',
      action:
        'Prototype an unpaid campaign concept around account pricing and customer self-service.',
      experiment:
        'Show two concept variations to six distributors; collect relevance ratings and qualitative objections.',
      metric:
        'Proposed: 4 of 6 participants rate the problem highly relevant and can describe the use case.',
      evidenceIds: ['NS-01', 'NS-03', 'CW-01'],
    },
  ],
  battlecards: [
    {
      competitorId: 'cartwise',
      summary: 'A packaged storefront platform with a clear story for brands entering wholesale.',
      wins: [
        'Lead with Northstar’s distributor-specific workflows and hybrid editor/API approach.',
        'Explore whether add-on dependencies matter for the buyer’s required workflows.',
      ],
      losses: [
        'Buyers who prioritize an all-in-one theme and app ecosystem may prefer Cartwise.',
        'Its illustrative entry subscription is lower, though billing terms and included costs differ.',
      ],
      objections: [
        {
          question: 'Cartwise looks less expensive. Why choose Northstar?',
          answer:
            'Compare the workflows and total cost you actually need. Cartwise’s demo price is billed annually and excludes apps; Northstar’s is monthly and excludes connector work. Neither number proves lower total cost.',
        },
        {
          question: 'We just need to launch a wholesale storefront.',
          answer:
            'If packaged themes meet your needs, Cartwise may be a good fit. Let’s clarify account pricing, approvals, and ERP requirements before recommending a platform.',
        },
      ],
      discovery: [
        'Which B2B workflows must be included at launch?',
        'Who will own and maintain app integrations?',
        'How will you evaluate total cost over the first year?',
      ],
      statement:
        'For growing distributors seeking both visual editing and API control, Northstar offers a focused B2B approach. Validate workflow fit before claiming an advantage.',
      evidenceIds: ['NS-01', 'NS-02', 'CW-01', 'CW-02', 'CW-03'],
    },
    {
      competitorId: 'meridian',
      summary: 'An enterprise suite focused on multi-brand, multi-region purchasing complexity.',
      wins: [
        'Focus on the buyer’s actual complexity rather than competing on enterprise breadth.',
        'Discuss Northstar’s documented self-service and visual editing capabilities.',
      ],
      losses: [
        'Meridian has a stronger demo narrative for global governance and quote approvals.',
        'Northstar’s approval workflow support is unknown in the demo evidence.',
      ],
      objections: [
        {
          question: 'We need enterprise-grade account approvals.',
          answer:
            'Meridian documents quote approvals in this demo. Northstar’s approval support is not established. Confirm the requirement with product specialists before positioning a fit.',
        },
        {
          question: 'Can Northstar implement faster?',
          answer:
            'We do not have verified implementation comparisons. Map scope, integrations, resources, and milestones together; avoid a blanket speed claim.',
        },
      ],
      discovery: [
        'How many buying entities and regions need distinct rules?',
        'Which governance requirements are non-negotiable?',
        'Who owns implementation scope and sign-off?',
      ],
      statement:
        'Northstar may suit growing distributors with focused B2B needs. Meridian may be a better fit where global purchasing complexity is the primary requirement.',
      evidenceIds: ['NS-01', 'NS-03', 'MD-01', 'MD-02'],
    },
    {
      competitorId: 'openlane',
      summary: 'A developer-first foundation for teams composing a custom commerce stack.',
      wins: [
        'Demonstrate the visual editor alongside API flexibility.',
        'Explore whether storefront maintenance fits the buyer’s engineering capacity.',
      ],
      losses: [
        'Engineering teams seeking deep custom control may prefer Openlane.',
        'We have no measured evidence that Northstar requires less effort for a specific deployment.',
      ],
      objections: [
        {
          question: 'We want full control of our storefront.',
          answer:
            'Openlane’s developer model may fit that priority. Northstar combines APIs with visual editing. Compare the specific extension points you need rather than claiming unlimited flexibility.',
        },
        {
          question: 'Does Openlane support account price lists?',
          answer:
            'The synthetic sources conflict. Treat availability as unconfirmed and ask for current documentation or a product demonstration.',
        },
      ],
      discovery: [
        'How much engineering capacity can you dedicate to storefront operations?',
        'Which experiences genuinely require custom development?',
        'What account pricing behavior needs to be demonstrated?',
      ],
      statement:
        'For teams seeking visual control and B2B workflows alongside APIs, evaluate Northstar. For a fully composed stack, assess Openlane against your engineering requirements.',
      evidenceIds: ['NS-01', 'OL-01', 'OL-02', 'OL-04'],
    },
  ],
});
