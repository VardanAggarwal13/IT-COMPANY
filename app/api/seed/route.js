import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import Service from '@/models/Service';
import TeamMember from '@/models/TeamMember';
import Testimonial from '@/models/Testimonial';
import Project from '@/models/Project';

const SERVICES = [
  {
    order: 1, title: 'Software Development', icon: 'Code2', color: 'primary', category: 'Development', featured: true,
    imageUrl: '/images/services/software-dev.jpg',
    description: 'Custom web applications and scalable solutions built for your unique business needs.',
    features: ['Single Page Applications', 'Progressive Web Apps', 'RESTful & GraphQL APIs', 'Database Architecture', 'Third-party Integrations', 'Performance Optimisation'],
  },
  {
    order: 2, title: 'Web Applications & Mobile', icon: 'Rocket', color: 'orange', category: 'Development', featured: true,
    imageUrl: '/images/services/mobile-apps.jpg',
    description: 'iOS & Android apps that deliver great experiences on every device.',
    features: ['React Native Development', 'Cross-platform Apps', 'App Store Deployment', 'Push Notifications', 'Offline Support', 'Performance Tuning'],
  },
  {
    order: 3, title: 'SaaS Development', icon: 'Cloud', color: 'cyan', category: 'Cloud', featured: true,
    imageUrl: '/images/services/saas-dev.jpg',
    description: 'Scalable SaaS products with multi-tenancy, billing and analytics built in.',
    features: ['Multi-tenant Architecture', 'Subscription & Billing (Stripe)', 'Analytics Dashboards', 'Role-based Access Control', 'API-first Design', 'White-label Solutions'],
  },
  {
    order: 4, title: 'Cloud & DevOps', icon: 'Cpu', color: 'purple', category: 'Cloud', featured: true,
    imageUrl: '/images/services/cloud-devops.jpg',
    description: 'Cloud infrastructure, CI/CD pipelines and DevOps on AWS, Azure and GCP.',
    features: ['AWS / Azure / GCP', 'CI/CD Pipeline Setup', 'Docker & Kubernetes', 'Infrastructure as Code', 'Monitoring & Alerting', 'Cost Optimisation'],
  },
  {
    order: 5, title: 'UI/UX Design', icon: 'Palette', color: 'pink', category: 'Design', featured: true,
    imageUrl: '/images/services/uiux-design.jpg',
    description: 'Beautiful design systems and interfaces your users will love every day.',
    features: ['User Research & Testing', 'Wireframing & Prototyping', 'Design System Creation', 'Component Libraries', 'Responsive Design', 'Accessibility (WCAG 2.1)'],
  },
  {
    order: 6, title: 'Digital Transformation', icon: 'Zap', color: 'yellow', category: 'Consulting', featured: true,
    imageUrl: '/images/services/digital-transform.jpg',
    description: 'Modernise your business processes and workflows with technology at scale.',
    features: ['Legacy System Modernisation', 'Process Automation', 'Digital Workflow Design', 'Data Migration', 'Change Management', 'Technology Roadmapping'],
  },
  {
    order: 7, title: 'AI & Automation', icon: 'Bot', color: 'green', category: 'AI', featured: true,
    imageUrl: '/images/services/ai-automation.jpg',
    description: 'Intelligent automation solutions that reduce manual work and cut costs.',
    features: ['Machine Learning Models', 'Natural Language Processing', 'Workflow Automation', 'Predictive Analytics', 'AI Chatbots', 'Data Pipeline Automation'],
  },
  {
    order: 8, title: 'Support & Maintenance', icon: 'Wrench', color: 'red', category: 'Support', featured: true,
    imageUrl: '/images/services/support.jpg',
    description: 'We keep your systems fast, secure and up to date with proactive support.',
    features: ['24/7 System Monitoring', 'Bug Fixes & Patches', 'Performance Tuning', 'Security Updates', 'Database Maintenance', 'Feature Enhancements'],
  },
  {
    order: 9, title: 'Social Media Marketing', icon: 'Share2', color: 'indigo', category: 'Marketing', featured: true,
    imageUrl: '/images/services/social-media-marketing.jpg',
    description: 'Data-driven strategies to grow your brand reach and engagement on every platform.',
    features: ['Brand Strategy', 'Content Creation', 'Audience Growth', 'Engagement Campaigns', 'Analytics & Reporting', 'Competitor Analysis'],
  },
  {
    order: 10, title: 'Performance Marketing', icon: 'Target', color: 'rose', category: 'Marketing', featured: true,
    imageUrl: '/images/services/performance-marketing.jpg',
    description: 'AI-powered Meta & Google Ads campaigns that maximise ROI through smart targeting, automation and real-time optimisation.',
    features: ['Meta & Google Ads', 'ROI Optimisation', 'A/B Testing', 'Retargeting Campaigns', 'Conversion Tracking', 'Budget Management'],
  },
  {
    order: 11, title: 'Social Media Management', icon: 'MessageSquare', color: 'violet', category: 'Marketing', featured: true,
    imageUrl: '/images/services/social-media-management.jpg',
    description: 'Full management of your social accounts — content creation, engagement and growth strategy.',
    features: ['Content Scheduling', 'Community Management', 'Platform Strategy', 'Influencer Outreach', 'Monthly Reporting', 'Crisis Management'],
  },
  {
    order: 12, title: 'Video Creation & Editing', icon: 'Video', color: 'amber', category: 'Creative', featured: true,
    imageUrl: '/images/services/video-editing.jpg',
    description: 'Professional video content for social media, ads and brand storytelling that converts viewers into customers.',
    features: ['Script Writing', 'Professional Filming', 'Post-Production Editing', 'Motion Graphics', 'Social Media Formats', 'Brand Storytelling'],
  },
];

const TEAM = [
  { order: 1, name: 'Abhishek Gupta',   role: 'CEO & Lead Architect',    initial: 'A', color: 'from-primary to-accent',   bio: 'Full-stack engineer with 8+ years building enterprise software for FinTech, HealthTech and SaaS companies. Passionate about scalable systems and clean architecture.',                              skills: ['Node.js', 'System Design', 'AWS'],        linkedin: '#', active: true },
  { order: 2, name: 'Vardan Aggarwal',  role: 'CTO & Frontend Lead',     initial: 'V', color: 'from-cyan to-primary',      bio: 'Expert in React, Next.js, and modern UI/UX. 6+ years crafting high-performance interfaces and design systems that users genuinely love.',                                                         skills: ['React', 'Next.js', 'UI/UX'],             linkedin: '#', active: true },
  { order: 3, name: 'Rahul Singh',      role: 'Cloud & DevOps Engineer',  initial: 'R', color: 'from-green-500 to-cyan',    bio: 'Specialises in cloud architecture, CI/CD automation, and database optimisation. Keeps client products running at 99.9% uptime.',                                                                   skills: ['AWS', 'Docker', 'Kubernetes'],            linkedin: '#', active: true },
  { order: 4, name: 'Priya Sharma',     role: 'UI/UX Design Lead',        initial: 'P', color: 'from-pink-500 to-primary',  bio: 'Creates intuitive design systems and user experiences that bridge the gap between aesthetics and real business outcomes. WCAG accessibility advocate.',                                          skills: ['Figma', 'Design Systems', 'Research'],   linkedin: '#', active: true },
];

const TESTIMONIALS = [
  { order: 1, name: 'James Carter',    designation: 'CTO',             company: 'FinNext',    message: 'Smartvings delivered a high-performance trading platform in record time. The codebase is clean, the architecture is solid, and the team communicated every step of the way. We shipped to production with zero issues.',                                  rating: 5, featured: true },
  { order: 2, name: 'Sarah Mitchell',  designation: 'Product Manager', company: 'HealthPace', message: 'From the first call to final launch, the team showed real ownership of our product. They proactively flagged risks, suggested better approaches, and felt like an extension of our own engineering team.',                                              rating: 5, featured: true },
  { order: 3, name: 'Michael Johnson', designation: 'Founder',         company: 'TravelApp',  message: 'They delivered 2 weeks ahead of schedule. The quality was exceptional and they understood our vision immediately. We have already started our second project with them — brilliant team.',                                                              rating: 5, featured: true },
];

const PROJECTS = [
  { order: 1, title: 'Trading Platform',           description: 'Real-time trading platform with advanced charts, portfolio tracking, and automated alerts.',                            imageLink: '/images/portfolio/fintech.jpg',     techStack: ['React', 'Node.js', 'WebSocket', 'PostgreSQL'],    liveLink: '#', category: 'FinTech',    year: '2024' },
  { order: 2, title: 'E-Commerce Platform',        description: 'Full-featured online store with real-time inventory, multi-currency and order tracking.',                              imageLink: '/images/portfolio/ecommerce.jpg',   techStack: ['Next.js', 'MongoDB', 'Stripe', 'Redis'],          liveLink: '#', githubLink: '#', category: 'E-Commerce', year: '2024' },
  { order: 3, title: 'Healthcare Dashboard',       description: 'HIPAA-compliant patient management with scheduling, EHR integration and billing automation.',                          imageLink: '/images/portfolio/healthcare.jpg',  techStack: ['React', 'TypeScript', 'PostgreSQL'],              liveLink: '#', category: 'HealthPace', year: '2024' },
  { order: 4, title: 'Project Management System',  description: 'Team collaboration platform with task boards, Gantt charts and time tracking.',                                        imageLink: '/images/portfolio/project-mgmt.jpg',techStack: ['Vue.js', 'Python', 'PostgreSQL'],                 liveLink: '#', category: 'E-Commerce', year: '2023' },
  { order: 5, title: 'EdTech Learning Platform',   description: 'Interactive learning platform with live classes, quizzes and certificate generation.',                                 imageLink: '/images/portfolio/edtech.jpg',      techStack: ['React', 'Node.js', 'MongoDB', 'WebRTC'],          liveLink: '#', githubLink: '#', category: 'Education', year: '2023' },
  { order: 6, title: 'Logistics Management System', description: 'End-to-end logistics tracking with route optimisation, driver management and analytics.',                             imageLink: '/images/portfolio/logistics.jpg',   techStack: ['React', 'Node.js', 'MongoDB', 'Google Maps API'], liveLink: '#', category: 'Logistics',  year: '2023' },
];

async function upsertAll(Model, data, key = 'title') {
  let upserted = 0;
  for (const item of data) {
    await Model.findOneAndUpdate({ [key]: item[key] }, item, { upsert: true, new: true });
    upserted++;
  }
  return upserted;
}

export async function GET() {
  try {
    await connectDB();

    const [s, t, tm, p] = await Promise.all([
      upsertAll(Service, SERVICES),
      upsertAll(TeamMember, TEAM, 'name'),
      upsertAll(Testimonial, TESTIMONIALS, 'name'),
      upsertAll(Project, PROJECTS),
    ]);

    return NextResponse.json({
      status: 'success',
      seeded: { services: s, team: t, testimonials: tm, projects: p },
    });
  } catch (error) {
    return NextResponse.json({ status: 'error', message: error.message }, { status: 500 });
  }
}
