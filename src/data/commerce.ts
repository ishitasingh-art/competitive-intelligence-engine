import { validateProject } from '../lib/models';

// Curated public-source register. No network requests are made by this module.
const evidence = (
  id: string,
  competitorId: string,
  company: string,
  title: string,
  url: string,
  kind: 'product' | 'pricing' | 'ai' | 'integration' | 'proof',
  excerpt: string,
  claimSupported: string,
  note: string,
) => ({
  id,
  competitorId,
  company,
  title,
  url,
  kind,
  excerpt,
  claimSupported,
  note,
  researchDate: '2026-12-09',
  publishedDate: url === sf ? '2024-11-22' : null,
  synthetic: false,
  verificationStatus: 'source-reviewed',
  sourceType:
    kind === 'pricing'
      ? 'official-pricing'
      : kind === 'proof'
        ? 'vendor-proof'
        : 'official-product',
});
const sf = 'https://www.salesforce.com/commerce/b2b-ecommerce/';
const sfPrice = 'https://www.salesforce.com/commerce/b2b-ecommerce/pricing/';
const sp = 'https://www.shopify.com/plus/solutions/b2b-ecommerce';
const spPrice = 'https://www.shopify.com/plus/pricing';
const ac = 'https://business.adobe.com/products/magento/b2b-ecommerce.html';
const acPrice = 'https://business.adobe.com/products/magento/pricing.html';
const acOverview = 'https://business.adobe.com/products/commerce.html';
const bc = 'https://www.bigcommerce.com/b2b-ecommerce/';
const bcPrice = 'https://www.bigcommerce.com/enterprise-pricing/';
const bcAI = 'https://www.bigcommerce.com/product/companion/';
const vendorCaveat =
  'Official vendor material, reviewed by the coding assistant, not independently tested or human-verified. Edition, region, release and contract availability require confirmation.';
const field = (
  owner: string,
  label: string,
  value: string,
  evidenceIds: string[],
  kind: 'vendor-claim' | 'source-backed' | 'unknown' = 'vendor-claim',
) => ({
  id: `${owner}-${label.toLowerCase().replaceAll(' ', '-')}`,
  label,
  value,
  evidenceIds,
  kind,
  synthetic: false,
  status: kind === 'unknown' ? 'unknown' : 'supported',
});
export const commerceProject = validateProject({
  id: 'commerce-research',
  name: 'B2B commerce · Public-source case study',
  category: 'Independent portfolio research · B2B commerce',
  synthetic: false,
  snapshotDate: '2026-12-09',
  productId: 'salesforce',
  summary:
    'Public vendor messaging presents four overlapping approaches to B2B commerce: Salesforce emphasizes connected sales, service and commerce; Shopify emphasizes an intuitive buying experience; Adobe emphasizes personalized buying and complex account structures; BigCommerce emphasizes procurement workflows and open integrations. These are positioning interpretations, not an independently validated product ranking.',
  summaryEvidenceIds: ['SF-01', 'SF-03', 'SP-01', 'AC-01', 'BC-01'],
  positioningMethodology:
    'Editorial map, not a benchmark. Horizontal placement represents emphasis on packaged self-service versus engineering-led configuration; vertical placement represents emphasis on extensibility and complex operating models. Coordinates use a 0–100 visual layout scale, not measured capability scores. Salesforce (35,72): connected workflow narrative; Shopify (78,58): themes, buyer portal and optional headless; Adobe (30,88): API-first and complex accounts; BigCommerce (65,75): procurement tools, buyer portal and open APIs. Each placement links to company evidence and a rationale. All four offer extensibility; small coordinate differences have no statistical meaning. No usability tests, buyer interviews, implementation comparisons or market-size estimates were performed.',
  narrative: {
    title: 'Position around a buying workflow, not an AI superlative.',
    body: 'For Salesforce, test a connected-workflow story with buyers who need sales and service context alongside account purchasing. Rival product pages also describe AI and B2B tools, so neither AI nor account pricing alone establishes a unique advantage.',
    statement: 'Connect the B2B buying journey to sales and service context.',
    caveat:
      'Prove the workflow with the buyer’s actual systems, licences, integration scope and approval rules. This is proposed messaging, not an established superiority claim.',
    evidenceIds: ['SF-03', 'SP-03', 'AC-03', 'BC-03'],
  },
  overviewInsights: [
    {
      title: 'Procurement features are a shared competitive territory',
      body: 'Shopify, Adobe and BigCommerce describe account-specific buying and review or quote workflows. Salesforce should demonstrate the required process rather than assume feature exclusivity.',
      evidenceIds: ['SF-01', 'SP-01', 'AC-01', 'BC-01'],
    },
    {
      title: 'AI labels conceal different users and tasks',
      body: 'Agentforce, Sidekick, Adobe’s discovery tools and Companion address overlapping but different workflows. Compare the user, task, control and package—not an undifferentiated AI checkbox.',
      evidenceIds: ['SF-01', 'SP-03', 'AC-03', 'BC-03'],
    },
  ],
  researchLimitations: [
    'Ten selected public official pages were reviewed on 9 December 2026. No private documentation, customer systems, crawling, paid APIs or live application collection was used.',
    'All capabilities and testimonials are vendor-described. No independent product test or human fact review has occurred; no record is human-verified.',
    'Shopify pricing was served in INR. Contract duration, geography, fees and merchant-specific terms must be confirmed; no currency conversion or total-cost ranking is made.',
    'Adobe’s customer-story section was a linked fragment in the retrieved page; no named Adobe customer outcome is established in this register.',
    'Salesforce’s B2B product page exposes a JSON-LD publication date of 22 November 2024; other selected pages do not reliably disclose publication dates. Adobe CMS card dates and component timestamps are not treated as publication dates.',
    'Implementation cost is unknown for all vendors. Salesforce buyer-defined approval workflow support is not established by the selected evidence. Unknown does not mean unavailable.',
    'No genuine contradictory claims were established within this selected source set. The synthetic demo retains its intentional conflict; real conflicts are never fabricated.',
    'This independent portfolio case study is not affiliated with or endorsed by any vendor. Research can become stale and must be rechecked before external sales use.',
  ],
  evidence: [
    evidence(
      'SF-01',
      'salesforce',
      'Salesforce',
      'Best B2B Commerce Platform | Salesforce',
      sf,
      'product',
      'Make sales reps more productive with self-serve, connected B2B Commerce. Get to market fast with prebuilt templates and Agentforce skills for merchandising … Agentforce Skills for Business Buyers',
      'Salesforce positions B2B Commerce around connected self-service and describes Agentforce merchandising skills.',
      vendorCaveat,
    ),
    evidence(
      'SF-02',
      'salesforce',
      'Salesforce',
      'Commerce Cloud Growth and Advanced Pricing | Salesforce',
      sfPrice,
      'pricing',
      'Commerce Cloud B2B Growth Edition … Contact for Pricing … Commerce Cloud B2B Advanced Edition … Contact for Pricing … We take a percentage of Gross Merchandise Value (GMV) based on commerce functionality needed.',
      'The public page lists Growth and Advanced editions, contact pricing and a GMV-based pricing approach; no percentage is established.',
      'Ellipses join labelled sections from the same page. No GMV rate, negotiated quote, total implementation cost or universal contract terms are inferred. ' +
        vendorCaveat,
    ),
    evidence(
      'SF-03',
      'salesforce',
      'Salesforce',
      'Best B2B Commerce Platform | Salesforce',
      sf,
      'integration',
      'Deliver tailored experiences for every buyer with account and buyer entitlements, negotiated pricing, tailored promotions, and personalized catalogs. … native connectivity between B2B Commerce and Sales. … a shared data model. … Headless B2B Commerce … B2B Commerce for Service',
      'Account-specific pricing/catalogs and the connected Sales narrative; the same page also describes headless Commerce APIs and Service connectivity.',
      'Ellipses separate account and Sales sections. Native connectivity is the vendor’s characterization, not a zero-integration-cost guarantee. ' +
        vendorCaveat,
    ),
    evidence(
      'SF-04',
      'salesforce',
      'Salesforce',
      'Best B2B Commerce Platform | Salesforce',
      sf,
      'proof',
      'Rochester Electronics',
      'The vendor page displays a Rochester Electronics logo; it does not establish quantified results.',
      'Supporting text is the customer logo image’s alt attribute, under the vendor’s trust section. A displayed logo is vendor-presented proof, not an independently confirmed deployment, endorsement or customer outcome.',
    ),
    evidence(
      'SP-01',
      'shopify',
      'Shopify',
      'B2B commerce platform for enterprise - Shopify',
      sp,
      'product',
      'The new standard for B2B selling … Manage companies with multiple buyers, locations, and permission levels … Go live with a theme, customize with code, or build headless with APIs. … Customer-specific catalogs … Checkout to draft … approve before fulfilling.',
      'B2B positioning, storefront options, account catalogs and review-before-fulfillment workflow are described by Shopify.',
      'Requested public URL redirects to /solutions/b2b/enterprise. Excerpts span labelled sections. Feature availability varies by country, plan, merchant settings and apps; this is not a Plus-only exclusivity claim. ' +
        vendorCaveat,
    ),
    evidence(
      'SP-02',
      'shopify',
      'Shopify',
      'Shopify Pricing: Find the Right Plan for Your Business - Shopify',
      spPrice,
      'pricing',
      'Plus … from … ₹175,000 … /mo … For complex businesses … Unlimited B2B catalogs … If you choose a 1- or 3-year Plus subscription, you can cancel when your term commitment expires.',
      'The retrieved pricing page displayed Plus from INR 175,000 per month and listed unlimited B2B catalogs, with term commitments referenced in the FAQ.',
      'The requested Plus URL led to a general pricing page with INR values. Text contains alternate billing states; no duration-to-price mapping is inferred. Confirm current currency, term, taxes, fees, country and actual quote. Publication date unavailable.',
    ),
    evidence(
      'SP-03',
      'shopify',
      'Shopify',
      'B2B commerce platform for enterprise - Shopify',
      sp,
      'ai',
      'Use Sidekick to build custom apps, analyze SKUs by territory, and answer complex questions about B2B performance. … Sync Shopify with your ERP, OMS, PIM, and more using integrations from NetSuite, Microsoft Dynamics 365 Business Central, Acumatica, and others.',
      'Shopify describes merchant-facing Sidekick tasks and an integration ecosystem for operational systems.',
      'Ellipses join AI and integration sections. Availability and connector scope require confirmation; no integration effort or AI quality comparison was tested. ' +
        vendorCaveat,
    ),
    evidence(
      'SP-04',
      'shopify',
      'Shopify',
      'B2B commerce platform for enterprise - Shopify',
      sp,
      'proof',
      'Shopify B2B allows us to engage with these customers in a new way—kind of like a typical DTC customer but for B2B.',
      'Shopify publishes a testimonial attributed to Brooklinen’s Kelly Hallinan.',
      'Vendor-published quote attributed on the page to Kelly Hallinan, Senior Vice President of Emerging Channels, Brooklinen. Not independently interviewed or verified; no performance metric is claimed.',
    ),
    evidence(
      'AC-01',
      'adobe',
      'Adobe',
      'B2B commerce optimization | Adobe Commerce',
      ac,
      'product',
      'Customer-specific price books and catalogs. … Buyer-defined purchase approval workflows. … Company accounts. … Parent-child account structure. … Streamlined quoting.',
      'Adobe describes account hierarchies, customer-specific terms, approvals and quoting for B2B purchasing.',
      'Requested URL redirects to /products/commerce/b2b-commerce-optimization.html. Package-specific inclusion is not established by this overview. CMS component/card dates are not treated as page publication dates. ' +
        vendorCaveat,
    ),
    evidence(
      'AC-02',
      'adobe',
      'Adobe',
      'Adobe Commerce Product Pricing',
      acPrice,
      'pricing',
      'Adobe Commerce as a Cloud Service (SaaS) … Adobe Commerce on Cloud (PaaS) … Adobe Commerce Optimizer … Get customized pricing for Adobe Commerce. … API-first, event driven … extensibility and integrations with App Builder, API Mesh, webhooks, and events. … global, multi-brand, B2B and B2C commerce experiences.',
      'Adobe lists distinct SaaS, PaaS and Optimizer offerings, customized pricing and integration/extensibility tools.',
      'Requested URL redirects to /products/commerce/pricing.html. Optimizer can pair with an existing transaction engine; do not equate it with a complete B2B transaction platform. Flattened comparison text cannot establish each feature’s package entitlement. ' +
        vendorCaveat,
    ),
    evidence(
      'AC-03',
      'adobe',
      'Adobe',
      'Adobe Commerce (Magento): B2B & B2C Enterprise Solutions | Adobe',
      acOverview,
      'ai',
      'Commerce for every journey. … Match customers to products faster with personalized search, category merchandising, and product recommendations powered by AI.',
      'Adobe’s positioning and AI-assisted discovery/personalization narrative, not independently measured conversion benefits.',
      'Company overview, not proof of availability in every B2B package. Linked customer-story fragment was not resolved; no named customer outcome is inferred. ' +
        vendorCaveat,
    ),
    evidence(
      'BC-01',
      'bigcommerce',
      'BigCommerce',
      'B2B ecommerce built for how business buyers actually buy | BigCommerce',
      bc,
      'product',
      'B2B buyers don’t shop. They procure. … Account pricing, buyer portals, quote workflows, and approval controls: Everything wholesalers, manufacturers, and distributors need.',
      'BigCommerce explicitly targets wholesalers, manufacturers and distributors with a procurement narrative and named B2B workflows.',
      'Requested URL redirects to /solutions/b2b-ecommerce-platform/. These are product-page assertions, not a complete entitlement or implementation specification. ' +
        vendorCaveat,
    ),
    evidence(
      'BC-02',
      'bigcommerce',
      'BigCommerce',
      'Enterprise Pricing FAQs | BigCommerce',
      bcPrice,
      'pricing',
      'Our Performance plans come with enhanced features … Request a quote … We provide pricing tailored to each merchant’s needs at any stage of growth.',
      'The enterprise pricing page presents Performance plans and tailored quotes, not a universal enterprise list price.',
      'Ellipses join the intro and base-cost FAQ. Standard small-business plan prices are not used as B2B Edition prices. B2B commercial entitlements and implementation costs require a quote. ' +
        vendorCaveat,
    ),
    evidence(
      'BC-03',
      'bigcommerce',
      'BigCommerce',
      'BigCommerce Companion: AI Assistant for Your Control Panel',
      bcAI,
      'ai',
      'BigCommerce Companion is an AI-powered assistant built into the BigCommerce control panel. … makes changes, like updating an order’s status, only after you preview and approve them.',
      'Companion is described as merchant-facing, with preview/approval for order-status changes.',
      'This is not a shopper-facing chatbot, nor proof of B2B-specific task coverage. The page says availability should be checked on the merchant’s store. No model accuracy, security or operational performance test was performed. ' +
        vendorCaveat,
    ),
    evidence(
      'BC-04',
      'bigcommerce',
      'BigCommerce',
      'B2B ecommerce built for how business buyers actually buy | BigCommerce',
      bc,
      'integration',
      'ERP, OMS, CRM? Say less. Simplify vital integrations with one-click or customize your automation with open APIs. … using integrations from Celigo, Patchworks, and others. … Open-source buyer portal … Headless support.',
      'BigCommerce markets open APIs and integration partners for operational systems.',
      'Vendor language such as “one-click” is not an independently verified implementation promise. The page also describes an open-source buyer portal and headless support; required custom work remains unknown. ' +
        vendorCaveat,
    ),
    evidence(
      'BC-05',
      'bigcommerce',
      'BigCommerce',
      'B2B ecommerce built for how business buyers actually buy | BigCommerce',
      bc,
      'proof',
      'This time, we were able to write the product integration code in a week’s time.',
      'BigCommerce publishes a United Aqua Group integration testimonial.',
      'Quote attributed on the page to Joe Fassbender, Business Transformation Manager, United Aqua Group. Vendor-published anecdote; not a universal implementation timeline or independently verified result.',
    ),
  ],
  competitors: [
    {
      id: 'salesforce',
      company: 'Salesforce',
      name: 'Salesforce Commerce Cloud',
      initials: 'SF',
      color: 'indigo',
      role: 'baseline',
      archetype: 'The connected workflow narrative',
      description:
        'Salesforce describes self-service B2B buying with account-specific experiences and connected sales/service workflows.',
      headline: 'Make sales reps more productive with self-serve, connected B2B Commerce.',
      audience: 'B2B business buyers and sales teams; fit depends on workflow requirements.',
      themes: ['Connected customer context', 'Self-service buying', 'Agentforce workflows'],
      strength:
        'A connected Sales and Service narrative to demonstrate when those workflows matter.',
      watchout:
        'Do not assume an integration-free deployment or unproven approval workflow coverage.',
      evidenceIds: ['SF-01', 'SF-02', 'SF-03', 'SF-04'],
      positioning: { selfServe: 35, flexibility: 72 },
      positioningRationale:
        'Connected Sales/Service and headless APIs suggest a workflow-led configuration story (SF-01, SF-03). Editorial placement, not measured usability.',
      claims: [
        field(
          'salesforce',
          'Starting price',
          'Contact pricing; GMV-based approach; percentage undisclosed',
          ['SF-02'],
          'source-backed',
        ),
        field('salesforce', 'Primary ICP', 'B2B business buyers and connected sales teams', [
          'SF-01',
          'SF-03',
        ]),
        field(
          'salesforce',
          'Storefront approach',
          'Prebuilt templates and headless Commerce APIs',
          ['SF-01', 'SF-03'],
        ),
        field(
          'salesforce',
          'Account pricing',
          'Negotiated pricing and personalized catalogs described',
          ['SF-03'],
        ),
        field(
          'salesforce',
          'Approval workflows',
          'Buyer-defined approval support requires verification',
          [],
          'unknown',
        ),
        field(
          'salesforce',
          'Integrations',
          'Sales/Service connectivity; shared data model described',
          ['SF-03'],
        ),
        field(
          'salesforce',
          'Customer proof',
          'Rochester Electronics logo displayed; outcomes unverified',
          ['SF-04'],
        ),
        field(
          'salesforce',
          'AI capabilities',
          'Agentforce merchandising and business-buyer skills described',
          ['SF-01'],
        ),
        field(
          'salesforce',
          'Packaging',
          'B2B Growth and Advanced editions; confirm entitlements',
          ['SF-02'],
          'source-backed',
        ),
        field(
          'salesforce',
          'Implementation cost',
          'Unknown; scope-specific estimate required',
          [],
          'unknown',
        ),
      ],
    },
    {
      id: 'shopify',
      company: 'Shopify',
      name: 'Shopify Plus',
      initials: 'S',
      color: 'teal',
      role: 'competitor',
      archetype: 'The intuitive buying narrative',
      description:
        'Shopify describes B2B company accounts, tailored catalogs and self-service alongside B2C commerce.',
      headline: 'The new standard for B2B selling',
      audience:
        'Complex businesses selling B2B or alongside B2C; not an employee-size segmentation.',
      themes: ['Intuitive buying', 'Combined B2B/B2C', 'Merchant-facing AI'],
      strength: 'A direct buying-experience story with themes, APIs and operational integrations.',
      watchout:
        'B2B features are not assumed Plus-exclusive; confirm current country, plan and app requirements.',
      evidenceIds: ['SP-01', 'SP-02', 'SP-03', 'SP-04'],
      positioning: { selfServe: 78, flexibility: 58 },
      positioningRationale:
        'Themes, an intuitive buyer portal and optional headless support suggest packaged self-service emphasis (SP-01); not a claim of faster implementation.',
      claims: [
        field(
          'shopify',
          'Starting price',
          'From ₹175,000/month displayed (INR); term needs confirmation',
          ['SP-02'],
          'source-backed',
        ),
        field('shopify', 'Primary ICP', 'Complex businesses; B2B or mixed B2B/B2C', [
          'SP-01',
          'SP-02',
        ]),
        field('shopify', 'Storefront approach', 'Themes, code customization or headless APIs', [
          'SP-01',
        ]),
        field(
          'shopify',
          'Account pricing',
          'Company-specific catalogs, pricing and terms described',
          ['SP-01'],
        ),
        field(
          'shopify',
          'Approval workflows',
          'Checkout-to-draft and review before fulfillment described',
          ['SP-01'],
        ),
        field('shopify', 'Integrations', 'ERP/OMS/PIM ecosystem; named integration providers', [
          'SP-03',
        ]),
        field(
          'shopify',
          'Customer proof',
          'Brooklinen testimonial; outcome not independently verified',
          ['SP-04'],
        ),
        field('shopify', 'AI capabilities', 'Sidekick for custom apps and B2B analysis described', [
          'SP-03',
        ]),
        field(
          'shopify',
          'Packaging',
          'Plus lists unlimited B2B catalogs; geography and terms vary',
          ['SP-02'],
          'source-backed',
        ),
        field(
          'shopify',
          'Implementation cost',
          'Unknown; scope-specific estimate required',
          [],
          'unknown',
        ),
      ],
    },
    {
      id: 'adobe',
      company: 'Adobe',
      name: 'Adobe Commerce',
      initials: 'A',
      color: 'amber',
      role: 'competitor',
      archetype: 'The personalized commerce narrative',
      description:
        'Adobe describes personalized B2B purchasing, complex company structures and configurable commerce offerings.',
      headline: 'Commerce for every journey.',
      audience: 'B2B and B2C businesses; multi-brand and global use cases described.',
      themes: ['Personalized discovery', 'Complex B2B buying', 'Composable experiences'],
      strength: 'A detailed account-structure, approval and personalization story.',
      watchout:
        'SaaS, PaaS and Optimizer are different offerings; confirm package-specific B2B scope.',
      evidenceIds: ['AC-01', 'AC-02', 'AC-03'],
      positioning: { selfServe: 30, flexibility: 88 },
      positioningRationale:
        'Complex account structures and API-first extensibility emphasize configurable operations (AC-01, AC-02); not a validated capability score.',
      claims: [
        field(
          'adobe',
          'Starting price',
          'Customized pricing; numeric quote not disclosed',
          ['AC-02'],
          'source-backed',
        ),
        field('adobe', 'Primary ICP', 'B2B/B2C; global and multi-brand use cases', ['AC-02']),
        field('adobe', 'Storefront approach', 'API-first extensibility; SaaS and PaaS offerings', [
          'AC-02',
        ]),
        field('adobe', 'Account pricing', 'Customer-specific price books and catalogs described', [
          'AC-01',
        ]),
        field('adobe', 'Approval workflows', 'Buyer-defined purchase approvals described', [
          'AC-01',
        ]),
        field(
          'adobe',
          'Integrations',
          'App Builder, API Mesh, webhooks and integration starter kits',
          ['AC-02'],
        ),
        field(
          'adobe',
          'Customer proof',
          'Named customer outcome not established in reviewed material',
          [],
          'unknown',
        ),
        field(
          'adobe',
          'AI capabilities',
          'AI-powered search, category merchandising and recommendations',
          ['AC-03'],
        ),
        field(
          'adobe',
          'Packaging',
          'SaaS, PaaS and Optimizer; do not equate entitlements',
          ['AC-02'],
          'source-backed',
        ),
        field(
          'adobe',
          'Implementation cost',
          'Unknown; scope-specific estimate required',
          [],
          'unknown',
        ),
      ],
    },
    {
      id: 'bigcommerce',
      company: 'BigCommerce',
      name: 'BigCommerce',
      initials: 'B',
      color: 'rose',
      role: 'competitor',
      archetype: 'The procurement narrative',
      description:
        'BigCommerce describes procurement workflows, buyer portals and open integrations for B2B sellers.',
      headline: 'B2B buyers don’t shop. They procure.',
      audience: 'Wholesalers, manufacturers and distributors.',
      themes: ['Procurement workflows', 'Open integrations', 'Merchant control'],
      strength: 'Procurement-specific language with named account, quote and approval workflows.',
      watchout:
        'Enterprise quotes and B2B entitlements need confirmation; Companion is merchant-facing.',
      evidenceIds: ['BC-01', 'BC-02', 'BC-03', 'BC-04', 'BC-05'],
      positioning: { selfServe: 65, flexibility: 75 },
      positioningRationale:
        'Buyer portals and procurement tooling alongside open APIs suggest a middle-to-configurable narrative (BC-01, BC-04); no total-cost advantage is established.',
      claims: [
        field(
          'bigcommerce',
          'Starting price',
          'Tailored enterprise quote; B2B terms require confirmation',
          ['BC-02'],
          'source-backed',
        ),
        field('bigcommerce', 'Primary ICP', 'Wholesalers, manufacturers and distributors', [
          'BC-01',
        ]),
        field(
          'bigcommerce',
          'Storefront approach',
          'Buyer portal, headless support and open APIs described',
          ['BC-01', 'BC-04'],
        ),
        field(
          'bigcommerce',
          'Account pricing',
          'Account pricing and buyer-specific catalogs described',
          ['BC-01'],
        ),
        field(
          'bigcommerce',
          'Approval workflows',
          'Quote workflows and approval controls described',
          ['BC-01'],
        ),
        field(
          'bigcommerce',
          'Integrations',
          'Open APIs; Celigo and Patchworks integrations cited',
          ['BC-04'],
        ),
        field(
          'bigcommerce',
          'Customer proof',
          'United Aqua Group testimonial; no general timeline inferred',
          ['BC-05'],
        ),
        field(
          'bigcommerce',
          'AI capabilities',
          'Companion: merchant assistant with approved order changes',
          ['BC-03'],
        ),
        field(
          'bigcommerce',
          'Packaging',
          'Enterprise page markets Performance plans; confirm B2B scope',
          ['BC-02'],
          'source-backed',
        ),
        field(
          'bigcommerce',
          'Implementation cost',
          'Unknown; scope-specific estimate required',
          [],
          'unknown',
        ),
      ],
    },
  ],
  opportunities: [
    {
      id: 'RC-OP-01',
      title: 'Make connected workflows tangible',
      segment: 'Sales-led B2B organizations evaluating Salesforce',
      description:
        'Test whether linking account purchasing to seller and service context is a meaningful selection criterion for buyers with those needs.',
      confidence: 'Moderate',
      confidenceRationale:
        'Salesforce documents this narrative; competitor materials show strong B2B overlap. No buyer research establishes willingness to pay.',
      evidenceIds: ['SF-03', 'SP-01', 'AC-01', 'BC-01'],
      assumption:
        'Connected workflow context matters more than a standalone storefront to this buyer segment.',
      validation:
        'Interview 8–10 recent evaluators, then demonstrate a single account-to-order-to-service workflow using confirmed entitlements.',
      impact: 'Differentiation hypothesis',
    },
    {
      id: 'RC-OP-02',
      title: 'Replace price anchoring with scope clarity',
      segment: 'Commerce, finance and IT evaluation teams',
      description:
        'Explore a transparent comparison worksheet that separates subscription terms, GMV, apps, integrations and implementation scope.',
      confidence: 'Moderate',
      confidenceRationale:
        'The public commercial models differ; actual quotes, negotiated rates and implementation costs are absent.',
      evidenceIds: ['SF-02', 'SP-02', 'AC-02', 'BC-02'],
      assumption: 'A structured worksheet helps buyers make better commercial comparisons.',
      validation:
        'Test with five evaluators using their approved public or anonymized proposals. Do not estimate undisclosed vendor costs.',
      impact: 'Evaluation-content hypothesis',
    },
    {
      id: 'RC-OP-03',
      title: 'Compare AI by job and control',
      segment: 'Commerce operations and merchandising leaders',
      description:
        'Test task-based AI messaging: identify who uses the assistant, what it changes, how it is approved, and what package is required.',
      confidence: 'Low',
      confidenceRationale:
        'All four vendors describe AI. No side-by-side task quality, safety or buyer-preference study was performed.',
      evidenceIds: ['SF-01', 'SP-03', 'AC-03', 'BC-03'],
      assumption:
        'Buyers find task-level evidence more useful than generic agentic-commerce language.',
      validation:
        'Ask six operators to evaluate a task checklist and request current vendor demonstrations for each required workflow.',
      impact: 'AI messaging hypothesis',
    },
  ],
  recommendations: [
    {
      id: 'RC-GTM-01',
      title: 'Lead with a connected-workflow demonstration',
      category: 'Messaging',
      priority: 'P1',
      effort: 'Medium',
      targetAudience: 'Sales-led B2B commerce evaluation teams',
      rationale:
        'Connected Sales/Service is Salesforce’s documented narrative, while competitor materials also describe account purchasing. Demonstration is stronger than a broad feature-superiority claim.',
      action:
        'Prototype a story linking account pricing, an assisted order and service context, with every component’s entitlement confirmed.',
      experiment:
        'Test the connected-workflow story against a generic AI-commerce pitch in eight moderated buyer sessions.',
      metric:
        'Proposed: 6 of 8 buyers identify the workflow benefit and the intended audience without prompting.',
      evidenceIds: ['SF-03', 'SP-01', 'AC-01', 'BC-01'],
    },
    {
      id: 'RC-GTM-02',
      title: 'Publish a buyer-owned commercial checklist',
      category: 'Content',
      priority: 'P1',
      effort: 'Small',
      targetAudience: 'Finance, procurement and commerce program owners',
      rationale:
        'GMV-based descriptions, localized Plus pricing and tailored enterprise quotes are not equivalent inputs to a price ranking.',
      action:
        'Create a blank worksheet for currency, term, GMV definition, feature entitlements, apps, integration scope and quote validity.',
      experiment:
        'Have five evaluators compare two permissioned proposals and identify missing assumptions.',
      metric: 'Proposed: 4 of 5 correctly distinguish subscription price from total project cost.',
      evidenceIds: ['SF-02', 'SP-02', 'AC-02', 'BC-02'],
    },
    {
      id: 'RC-GTM-03',
      title: 'Train sales to qualify procurement complexity',
      category: 'Enablement',
      priority: 'P1',
      effort: 'Small',
      targetAudience: 'Sales and solution consulting teams',
      rationale:
        'Competing vendors describe genuine quote, approval and account workflows; discovery should establish fit before competitive positioning.',
      action:
        'Use the three battlecards to qualify account hierarchies, approvals, seller involvement and existing system ownership. Flag Salesforce approval specifics for verification.',
      experiment:
        'Role-play three buyer situations and require documented product confirmations for unresolved requirements.',
      metric:
        'Proposed: each role-play produces an agreed workflow map and a list of unresolved entitlements.',
      evidenceIds: ['SF-01', 'SF-03', 'SP-01', 'AC-01', 'BC-01'],
    },
    {
      id: 'RC-GTM-04',
      title: 'Test an AI workflow clinic concept',
      category: 'Campaign',
      priority: 'P2',
      effort: 'Medium',
      targetAudience: 'Merchandising and commerce operations leaders',
      rationale:
        'Vendor AI stories span merchant tasks, discovery and buyer workflows. Generic AI claims do not identify a unique advantage.',
      action:
        'Design an unpaid workshop concept comparing job, input, output, approval, availability and evidence requirements for an AI task.',
      experiment: 'Show the concept to six operators before approving promotion or campaign spend.',
      metric:
        'Proposed: 4 of 6 identify a relevant task and name the evidence they need to evaluate it.',
      evidenceIds: ['SF-01', 'SP-03', 'AC-03', 'BC-03'],
    },
  ],
  battlecards: [
    {
      competitorId: 'shopify',
      summary:
        'Shopify Plus is the commercial focus here; B2B capabilities are described across Shopify materials and are not assumed exclusive to Plus.',
      wins: [
        'When Sales/Service context matters, demonstrate Salesforce’s documented connected workflow rather than claim unique account pricing.',
        'Validate how seller-assisted buying fits the prospect’s existing systems.',
      ],
      losses: [
        'Shopify describes themes, a buyer portal, B2B catalogs and checkout review; it may fit buyers prioritizing that experience.',
        'No evidence establishes Salesforce as faster, cheaper or more usable.',
      ],
      objections: [
        {
          question: 'Is Shopify missing serious B2B capabilities?',
          answer:
            'No such blanket claim is supported. Shopify describes company accounts, catalogs, quantity rules and review-before-fulfillment. Map the actual buying workflow and confirm plan, country and app requirements.',
        },
        {
          question: 'Is Plus cheaper than Salesforce?',
          answer:
            'We cannot establish total cost. The reviewed Plus response displayed INR starting pricing; Salesforce describes contact pricing and GMV. Obtain comparable scoped quotes before making a cost claim.',
        },
      ],
      discovery: [
        'Which account, price-list and approval rules must be demonstrated?',
        'Does the team need connected seller and service context?',
        'Which country, term and integration scope should quotes cover?',
      ],
      statement:
        'Evaluate Salesforce when connected selling and service workflows are central. Evaluate Shopify against the exact buying experience and commercial terms you need.',
      evidenceIds: ['SF-02', 'SF-03', 'SP-01', 'SP-02', 'SP-03'],
    },
    {
      competitorId: 'adobe',
      summary:
        'Adobe describes personalized B2B purchasing and complex account structures across distinct commerce offerings.',
      wins: [
        'For buyers prioritizing Salesforce Sales/Service context, demonstrate that connected workflow with confirmed licences.',
        'Compare an actual use case instead of equating personalization messaging with a measured outcome.',
      ],
      losses: [
        'Adobe documents account hierarchies and buyer-defined purchase approvals in the reviewed B2B material.',
        'Salesforce buyer-defined approval specifics remain unverified in this source set; do not claim parity.',
      ],
      objections: [
        {
          question: 'Adobe supports complex purchase approvals. Can Salesforce do the same?',
          answer:
            'Adobe’s page explicitly describes buyer-defined approvals. The selected Salesforce material does not establish equivalent details. Obtain current product documentation and a workflow demonstration before answering.',
        },
        {
          question: 'Which Adobe package are we comparing?',
          answer:
            'Confirm SaaS versus PaaS and whether Optimizer is only the storefront/merchandising layer alongside an existing transaction engine. Do not transfer one package’s claims or costs to another.',
        },
      ],
      discovery: [
        'Which account hierarchy and approval paths are mandatory?',
        'Are you evaluating a transaction platform or an optimization layer?',
        'Which CRM, experience and back-office systems remain in scope?',
      ],
      statement:
        'Position Salesforce around a demonstrated connected-workflow fit. Compare Adobe at the named package and workflow level, acknowledging its documented B2B controls.',
      evidenceIds: ['SF-03', 'AC-01', 'AC-02', 'AC-03'],
    },
    {
      competitorId: 'bigcommerce',
      summary:
        'BigCommerce targets wholesalers, manufacturers and distributors with procurement-specific language and open integrations.',
      wins: [
        'When shared Sales/Service context is a requirement, demonstrate Salesforce’s connected workflow and the real integration boundaries.',
        'Make the evaluation about operational fit rather than an unproven enterprise-versus-simple distinction.',
      ],
      losses: [
        'BigCommerce describes account pricing, buyer portals, quotes and approvals; these directly overlap the buying problem.',
        'Its open APIs and integration ecosystem merit evaluation; there is no verified Salesforce cost or implementation-speed advantage.',
      ],
      objections: [
        {
          question: 'Does BigCommerce lack enterprise B2B workflows?',
          answer:
            'The vendor explicitly describes procurement workflows, account pricing and approvals. Test the required process and contract entitlements; a blanket absence claim would be unsupported.',
        },
        {
          question: 'Is Companion the same as a buyer-facing commerce agent?',
          answer:
            'No. The Companion FAQ describes a merchant-facing control-panel assistant with preview and approval for changes. Compare each vendor’s AI by user and task, not product name alone.',
        },
      ],
      discovery: [
        'Which procurement controls and account structures need proof?',
        'Who owns ERP/CRM integration and ongoing change management?',
        'Which AI jobs are merchant-facing and which are buyer-facing?',
      ],
      statement:
        'Evaluate Salesforce’s connected Sales/Service narrative against BigCommerce’s procurement and integration approach using a common workflow and scoped quotes.',
      evidenceIds: ['SF-03', 'BC-01', 'BC-02', 'BC-03', 'BC-04'],
    },
  ],
});
