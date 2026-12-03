import { cld } from '../cloudinary';

// NOTE: These three case studies and their metrics come from the approved homepage design.
// Replace the figures with verified client results (and get client approval) before launch.
export const caseStudies = [
  {
    slug: 'commerce-platform-automation',
    tag: 'E-Commerce',
    title: 'Modern commerce platform that reduced operational effort',
    short: 'A scalable platform with automation, real-time analytics and an enhanced customer experience.',
    image: cld('work-commerce', 1600),
    industry: 'retail-commerce',
    services: ['web-development', 'cloud-devops', 'ai-automation'],
    metrics: [
      { value: '42%', label: 'Lower operational effort' },
      { value: '2.5x', label: 'Increase in conversions' },
      { value: '1M+', label: 'Active users' },
    ],
    challenge: 'Order handling, inventory updates and customer communication were spread across disconnected tools. Teams re-keyed data by hand and the storefront slowed during peak campaigns.',
    solution: 'We replatformed onto a headless commerce architecture, automated order and inventory flows, added real-time analytics for operations, and rebuilt the storefront for speed and conversion.',
    results: ['Automated order, inventory and notification workflows', 'Storefront performance tuned for peak traffic', 'Operations dashboard with live fulfilment metrics', 'Cleaner checkout driving higher conversion'],
    stack: ['Next.js', 'Node.js', 'PostgreSQL', 'Redis', 'AWS'],
  },
  {
    slug: 'enterprise-operations-platform',
    tag: 'Enterprise',
    title: 'Streamlined enterprise operations with a unified web platform',
    short: 'One web platform replacing a patchwork of spreadsheets and legacy tools.',
    image: cld('work-enterprise'),
    industry: 'logistics',
    services: ['digital-transformation', 'web-development', 'ui-ux-design'],
    metrics: [
      { value: '1', label: 'Unified platform' },
      { value: '60%', label: 'Fewer manual hand-offs' },
      { value: '12 wks', label: 'To first production release' },
    ],
    challenge: 'Operations teams relied on spreadsheets, email and several legacy tools, which made reporting slow and error-prone.',
    solution: 'We consolidated key workflows into a single role-based web platform, integrated existing systems, and migrated data in verified stages while the old tools kept running.',
    results: ['Single source of truth for operational data', 'Role-based dashboards for each team', 'Phased migration with no downtime', 'Reporting that used to take days now takes minutes'],
    stack: ['React', 'Node.js', 'PostgreSQL', 'Azure'],
  },
  {
    slug: 'customer-mobile-experience',
    tag: 'Mobile App',
    title: 'Customer mobile experience that increased engagement by 3x',
    short: 'A cross-platform app that turned occasional visitors into daily users.',
    image: cld('work-mobile'),
    industry: 'retail-commerce',
    services: ['mobile-app-development', 'ui-ux-design', 'digital-marketing'],
    metrics: [
      { value: '3x', label: 'Customer engagement' },
      { value: '4.7', label: 'Average store rating' },
      { value: '1', label: 'Shared codebase' },
    ],
    challenge: 'Customers relied on a slow mobile website, and the business had no direct channel for offers, reminders or loyalty.',
    solution: 'We designed and built a cross-platform app with personalised content, push notifications and loyalty features, backed by analytics to guide each release.',
    results: ['Single React Native codebase for iOS and Android', 'Personalised home feed and push campaigns', 'In-app loyalty and offers', 'Release cadence driven by analytics'],
    stack: ['React Native', 'Node.js', 'Firebase', 'GraphQL'],
  },
];

export const getCaseStudy = (slug) => caseStudies.find((c) => c.slug === slug);
