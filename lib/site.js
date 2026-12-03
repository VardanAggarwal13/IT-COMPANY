// Site-wide config. Page content lives in lib/content/*; navigation and the sitemap derive from it.
import { CLD_BASE, cld } from './cloudinary';
import { services, serviceGroups, getServicesByGroup } from './content/services';
import { industries } from './content/industries';
import { products } from './content/products';

export { cld };

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.smartvings.com').replace(/\/$/, '');

export const site = {
  name: 'Smartvings',
  legalName: 'Smartvings',
  tagline: 'Engineering Digital Products That Move Business Forward',
  email: 'teamsmartvings@gmail.com',
  foundingYear: 2016,
  city: 'Delhi',
  country: 'IN',
  social: {
    linkedin: 'https://linkedin.com/company/smartvings',
    twitter: 'https://twitter.com/smartvings',
    github: 'https://github.com/smartvings',
    instagram: '',
    facebook: '',
    youtube: '',
  },
};

// Brand logo (Cloudinary public id: smartvings/logo, stored as WebP).
// `src` is the trimmed lockup (945x540); `mark` is the square emblem for favicons and structured data.
export const logo = {
  src: `${CLD_BASE}/e_trim:15/f_auto,q_auto/smartvings/logo`,
  width: 945,
  height: 540,
  // PNG variant for contexts that cannot render WebP (e.g. the Open Graph image generator).
  png: `${CLD_BASE}/e_trim:15/w_700,f_png/smartvings/logo`,
  mark: `${CLD_BASE}/e_trim:15/c_crop,g_north,w_1.0,h_0.64,fl_relative/c_pad,w_512,h_512,b_white/f_png/smartvings/logo`,
};

export function absoluteUrl(path = '/') {
  return `${SITE_URL}${path === '/' ? '' : path}`;
}

/* ───────── Navigation (derived from content) ───────── */

export const navigation = [
  {
    label: 'What We Do',
    items: serviceGroups.map((g) => ({
      title: g.title,
      href: `/services#${g.id}`,
      desc: getServicesByGroup(g.id).map((s) => s.title).join(' · '),
    })),
  },
  {
    label: 'Products',
    items: products.map((p) => ({ title: p.name, href: `/products/${p.slug}`, desc: p.kind })),
  },
  {
    label: 'Industries',
    items: industries.map((i) => ({ title: i.name, href: `/industries/${i.slug}` })),
  },
  { label: 'Work', href: '/portfolio' },
  { label: 'Insights', href: '/blog' },
  {
    label: 'Company',
    items: [
      { title: 'About Us', href: '/about', desc: 'Our story, team and values.' },
      { title: 'Contact', href: '/contact', desc: 'Start a conversation with us.' },
    ],
  },
];

export const footerColumns = [
  {
    title: 'Services',
    links: services.slice(0, 7).map((s) => ({ name: s.title, href: `/services/${s.slug}` })).concat([{ name: 'All services', href: '/services' }]),
  },
  {
    title: 'Products',
    links: products.map((p) => ({ name: p.name, href: `/products/${p.slug}` })).concat([{ name: 'All products', href: '/products' }]),
  },
  {
    title: 'Industries',
    links: industries.map((i) => ({ name: i.name, href: `/industries/${i.slug}` })),
  },
  {
    title: 'Company',
    links: [
      { name: 'About Us', href: '/about' },
      { name: 'Our Work', href: '/portfolio' },
      { name: 'Blog', href: '/blog' },
      { name: 'Contact Us', href: '/contact' },
    ],
  },
];

/* ───────── Homepage content ───────── */

export const hero = {
  eyebrow: 'Ideas · Engineering · Real Impact',
  title: 'Engineering Digital Products That Move',
  titleAccent: 'Business Forward.',
  description:
    'Smartvings helps ambitious companies design, build, modernize and scale web, mobile, cloud and AI-powered products.',
};

// Replace with your real figures. These match the numbers previously published on the site.
export const stats = [
  { value: '50+', label: 'Projects Delivered' },
  { value: '30+', label: 'Happy Clients' },
  { value: '10+', label: 'Years of Experience' },
  { value: '12+', label: 'Technology Specialists' },
];

// Client logos: only list companies that have actually agreed to be shown.
// Each entry: { name, logo: '/images/clients/name.svg' }. Section hides itself when empty.
export const trustedBy = [];

export const solutions = [
  {
    id: 'product-engineering',
    title: 'Product Engineering',
    desc: 'End-to-end product development for web, mobile and SaaS platforms that are scalable, secure and built for growth.',
    icon: 'product',
    tint: 'blue',
    points: ['Web Platforms', 'Mobile App Development', 'SaaS Product Development', 'Product Modernization'],
    href: '/services#product-engineering',
  },
  {
    id: 'design',
    title: 'Digital Experience & Design',
    desc: 'Human-centred design and experience led development that helps you engage and convert your users.',
    icon: 'design',
    tint: 'indigo',
    points: ['UX/UI Design', 'Product Design', 'Web Experience', 'Design Systems'],
    href: '/services#design',
  },
  {
    id: 'cloud-data-ai',
    title: 'Cloud, Data & AI',
    desc: 'Modernize your infrastructure and harness the power of data and AI to drive efficiency and innovation.',
    icon: 'cloud',
    tint: 'orange',
    points: ['Cloud Modernization', 'Data Engineering', 'AI Integration', 'DevOps & Automation'],
    href: '/services#cloud-data-ai',
  },
];

export const whyUs = [
  { icon: 'product', title: 'Product Thinking', desc: 'We think beyond development to create products that solve real business problems.' },
  { icon: 'talent', title: 'Senior Engineering Talent', desc: 'Work with experienced engineers, designers and product strategists.' },
  { icon: 'scale', title: 'Built for Scale', desc: 'Our solutions are secure, scalable and ready for future growth.' },
  { icon: 'partner', title: 'Long-Term Partnership', desc: 'We work as an extension of your team, committed to your success.' },
];

export const techStack = [
  { name: 'AWS', icon: 'aws' },
  { name: 'Microsoft Azure', icon: 'azure' },
  { name: 'Google Cloud', icon: 'gcp' },
  { name: 'GitHub', icon: 'github' },
  { name: 'Salesforce', icon: 'salesforce' },
  { name: 'Docker', icon: 'docker' },
  { name: 'Kubernetes', icon: 'k8s' },
];

export const processSteps = [
  { n: '01', title: 'Discover', desc: 'Understand goals, users and opportunities.' },
  { n: '02', title: 'Define', desc: 'Create strategy, roadmap and requirements.' },
  { n: '03', title: 'Design', desc: 'Craft intuitive and engaging experiences.' },
  { n: '04', title: 'Build', desc: 'Develop, test and iterate with agility.' },
  { n: '05', title: 'Scale', desc: 'Deploy, optimize and support for long-term growth.' },
];
