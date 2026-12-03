import { cld } from '../cloudinary';

// NOTE: product names/descriptions mirror the approved homepage design. Confirm they match real products before launch.
export const products = [
  {
    slug: 'flowops',
    name: 'FlowOps',
    kind: 'Operations Management Platform',
    tone: 'blue',
    image: cld('product-flowops'),
    short: 'Simplify and automate business operations with real-time insights.',
    headline: 'One place to design, run and measure how work gets done.',
    overview: 'FlowOps brings tasks, approvals and handovers into automated workflows, so teams stop chasing updates and managers see where work is stuck, as it happens.',
    features: [
      { title: 'Workflow automation', desc: 'Model approvals, routing and reminders visually, then let the platform run them.' },
      { title: 'Team collaboration', desc: 'Shared queues, comments and ownership so nothing falls between teams.' },
      { title: 'Real-time analytics', desc: 'Live throughput, bottleneck and SLA views for operations leaders.' },
      { title: 'Integrations', desc: 'Connect the tools you already use through APIs and webhooks.' },
    ],
    useCases: ['Employee onboarding', 'Procurement approvals', 'Field service scheduling', 'Compliance workflows'],
  },
  {
    slug: 'pulsedesk',
    name: 'PulseDesk',
    kind: 'Customer Support Platform',
    tone: 'violet',
    image: cld('product-pulsedesk'),
    short: 'Deliver faster, smarter and more personalised customer support.',
    headline: 'Support that resolves issues faster and learns from every conversation.',
    overview: 'PulseDesk unifies email, chat and social conversations into one inbox, uses AI to draft and route replies, and shows teams exactly where customers are waiting.',
    features: [
      { title: 'Omnichannel inbox', desc: 'Email, chat and social conversations in a single shared workspace.' },
      { title: 'AI-powered assistance', desc: 'Suggested replies, summaries and routing, with agents always in control.' },
      { title: 'Knowledge base', desc: 'Self-service articles that deflect repeat questions.' },
      { title: 'Performance analytics', desc: 'Response time, resolution and satisfaction metrics by team and channel.' },
    ],
    useCases: ['E-commerce support', 'SaaS customer success', 'IT help desks', 'Service-level reporting'],
  },
  {
    slug: 'insighthub',
    name: 'InsightHub',
    kind: 'Data & Analytics Platform',
    tone: 'emerald',
    image: cld('product-insighthub'),
    short: 'Turn data into actionable insights with AI-powered analytics.',
    headline: 'From scattered data to decisions your team can act on.',
    overview: 'InsightHub connects your data sources, models the metrics that matter and presents them in dashboards anyone can read, with predictive insights that flag what is likely to happen next.',
    features: [
      { title: 'Custom dashboards', desc: 'Drag-and-drop dashboards tailored to each team and role.' },
      { title: 'Predictive insights', desc: 'Forecasts and anomaly alerts surfaced before problems grow.' },
      { title: 'Business intelligence', desc: 'A governed metrics layer so everyone uses the same numbers.' },
      { title: 'Data connectors', desc: 'Pull from databases, SaaS tools and spreadsheets with scheduled refresh.' },
    ],
    useCases: ['Executive reporting', 'Sales forecasting', 'Product analytics', 'Operations monitoring'],
  },
];

export const getProduct = (slug) => products.find((p) => p.slug === slug);
