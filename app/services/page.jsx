import Link from 'next/link';
import { Code2, Cloud, Palette, Lightbulb, Cpu, Shield, Users, Rocket, ArrowRight, CheckCircle, TrendingUp, Share2, Target, Video, Megaphone } from 'lucide-react';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import PageHero from '@/components/ui/PageHero';
import SectionBadge from '@/components/ui/SectionBadge';
import CTASection from '@/components/ui/CTASection';

export const metadata = {
  title: 'Services — Software Development, Digital Marketing & Performance Marketing',
  description: 'End-to-end services: custom software development, SaaS, cloud & DevOps, UI/UX design, social media marketing, digital marketing, AI-powered performance marketing, video creation and social media management.',
  openGraph: {
    title: 'DevsFusion Services | Software Development & Digital Marketing',
    description: 'We build software and grow businesses online — from custom web apps to social media marketing, Meta Ads, Google Ads and video creation.',
  },
  alternates: { canonical: 'https://devsfusion.com/services' },
};

const services = [
  {
    title: 'Custom Software Development',
    icon: <Code2 size={20} />, color: 'text-primary', bg: 'bg-primary/10', border: 'border-primary/20',
    desc: 'Tailored, secure and scalable software solutions for your unique business needs.',
    features: ['Single Page Applications', 'Progressive Web Apps', 'RESTful & GraphQL APIs', 'Database Architecture', 'Third-party Integrations', 'Performance Optimisation'],
    tag: 'Development',
    img: '/images/services/software-dev.jpg',
  },
  {
    title: 'Web Applications & Mobile Apps',
    icon: <Rocket size={20} />, color: 'text-orange-400', bg: 'bg-orange-400/10', border: 'border-orange-400/20',
    desc: 'iOS & Android apps that deliver great experiences on any device.',
    features: ['React Native Development', 'Cross-platform Apps', 'App Store Deployment', 'Push Notifications', 'Offline Support', 'Performance Tuning'],
    tag: 'Development',
    img: '/images/services/mobile-apps.jpg',
  },
  {
    title: 'SaaS Development',
    icon: <Cloud size={20} />, color: 'text-cyan', bg: 'bg-cyan/10', border: 'border-cyan/20',
    desc: 'Scalable SaaS products with multi-tenancy, billing, and analytics built in.',
    features: ['Multi-tenant Architecture', 'Subscription & Billing (Stripe)', 'Analytics Dashboards', 'Role-based Access Control', 'API-first Design', 'White-label Solutions'],
    tag: 'Cloud',
    img: '/images/services/saas-dev.jpg',
  },
  {
    title: 'Cloud & DevOps',
    icon: <Cpu size={20} />, color: 'text-green-400', bg: 'bg-green-400/10', border: 'border-green-400/20',
    desc: 'Secure cloud solutions and DevOps services for maximum uptime and scale.',
    features: ['AWS / Azure / GCP', 'CI/CD Pipeline Setup', 'Docker & Kubernetes', 'Infrastructure as Code', 'Monitoring & Alerting', 'Cost Optimisation'],
    tag: 'Cloud',
    img: '/images/services/cloud-devops.jpg',
  },
  {
    title: 'UI/UX Design',
    icon: <Palette size={20} />, color: 'text-pink-400', bg: 'bg-pink-400/10', border: 'border-pink-400/20',
    desc: 'Beautiful, functional design systems and interfaces that users love.',
    features: ['User Research & Testing', 'Wireframing & Prototyping', 'Design System Creation', 'Component Libraries', 'Responsive Design', 'Accessibility (WCAG 2.1)'],
    tag: 'Design',
    img: '/images/services/uiux-design.jpg',
  },
  {
    title: 'IT Consulting & Strategy',
    icon: <Lightbulb size={20} />, color: 'text-yellow-400', bg: 'bg-yellow-400/10', border: 'border-yellow-400/20',
    desc: 'Strategic technology guidance to make the right architectural decisions.',
    features: ['Technology Stack Audit', 'Architecture Planning', 'Code Reviews', 'Team Training', 'Security Best Practices', 'Digital Transformation'],
    tag: 'Consulting',
    img: '/images/services/consulting.jpg',
  },
  {
    title: 'Social Media Marketing',
    icon: <TrendingUp size={20} />, color: 'text-rose-400', bg: 'bg-rose-400/10', border: 'border-rose-400/20',
    desc: 'Data-driven social media marketing strategies to grow your brand, reach and engagement across every platform.',
    features: ['Content Strategy & Planning', 'Instagram & Facebook Marketing', 'LinkedIn Marketing', 'Community Management', 'Analytics & Reporting', 'Hashtag & Trend Research'],
    tag: 'Marketing',
    img: '/images/services/social-media.jpg',
  },
  {
    title: 'Digital Marketing',
    icon: <Target size={20} />, color: 'text-amber-400', bg: 'bg-amber-400/10', border: 'border-amber-400/20',
    desc: 'Full-funnel digital marketing solutions to drive traffic, leads and conversions for your business.',
    features: ['SEO & Content Marketing', 'Email Marketing Campaigns', 'Conversion Rate Optimisation', 'Marketing Automation', 'Competitor Analysis', 'ROI Tracking & Reporting'],
    tag: 'Marketing',
    img: '/images/services/digital-marketing.jpg',
  },
  {
    title: 'Social Media Management',
    icon: <Share2 size={20} />, color: 'text-teal-400', bg: 'bg-teal-400/10', border: 'border-teal-400/20',
    desc: 'End-to-end management of your social media presence across all platforms so you can focus on your business.',
    features: ['Account Setup & Optimisation', 'Daily Content Posting', 'Audience Engagement', 'DM & Comment Management', 'Monthly Performance Reports', 'Cross-platform Scheduling'],
    tag: 'Marketing',
    img: '/images/services/social-management.jpg',
  },
  {
    title: 'Performance Marketing',
    icon: <Megaphone size={20} />, color: 'text-blue-400', bg: 'bg-blue-400/10', border: 'border-blue-400/20',
    desc: 'AI-powered Meta & Google Ads campaigns built to scale — leveraging machine learning, smart bidding and precision targeting to maximise your ROI across every paid channel.',
    features: ['Meta Ads (Facebook & Instagram)', 'Google Search & Display Ads', 'AI-Driven Smart Bidding', 'Audience Targeting & Retargeting', 'Creative Ad Design & A/B Testing', 'Real-Time ROI Reporting'],
    tag: 'Paid Ads',
    img: '/images/services/meta-ads.jpg',
  },
  {
    title: 'Video Creation & Editing',
    icon: <Video size={20} />, color: 'text-violet-400', bg: 'bg-violet-400/10', border: 'border-violet-400/20',
    desc: 'Professional video content creation and editing for social media, ads and brand storytelling that converts.',
    features: ['Short-form Reels & TikToks', 'Brand Story Videos', 'Ad Creative Production', 'Motion Graphics & Captions', 'Thumbnail Design', 'YouTube Video Editing'],
    tag: 'Creative',
    img: '/images/services/video-editing.jpg',
  },
];

const process = [
  { step: '01', title: 'Discovery & Planning', desc: 'Deep-dive into your goals and business context to define the right solution.' },
  { step: '02', title: 'Architecture & Design', desc: 'Technical architecture and UI/UX design before a single line of code is written.' },
  { step: '03', title: 'Agile Development', desc: 'Iterative development with weekly demos and full transparency.' },
  { step: '04', title: 'Launch & Scale', desc: 'Deployment, monitoring and ongoing support so your product grows seamlessly.' },
];

export default function Services() {
  return (
    <div className="min-h-screen">
      <PageHero
        badge="Services"
        align="center"
        title={<>End-to-End <span className="text-gradient">Software & Marketing</span> Services</>}
        subtitle="From custom software development to social media marketing, AI-powered performance marketing and video creation — we cover everything your business needs to grow and scale."
      />

      {/* Services grid */}
      <section className="px-4 sm:px-6 pb-24">
        <div className="container mx-auto max-w-7xl">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((s) => (
              <Card key={s.title} className="group hover:border-primary/30 hover:-translate-y-1 transition-all duration-300 flex flex-col overflow-hidden p-0">
                {/* Image header */}
                <div className="relative h-44 overflow-hidden flex-shrink-0">
                  <img src={s.img} alt={s.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-card/30 to-transparent" />
                  <div className="absolute bottom-3 left-4 flex items-center gap-2">
                    <div className={`w-8 h-8 ${s.bg} border ${s.border} rounded-lg flex items-center justify-center`}>
                      <span className={s.color}>{s.icon}</span>
                    </div>
                    <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${s.bg} ${s.color} border ${s.border} backdrop-blur-sm`}>{s.tag}</span>
                  </div>
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="text-base font-bold text-foreground mb-2">{s.title}</h3>
                  <p className="text-sm text-body leading-relaxed mb-4">{s.desc}</p>
                  <ul className="space-y-1.5 flex-grow mb-5">
                    {s.features.map(f => (
                      <li key={f} className="flex items-center gap-2 text-xs text-body">
                        <CheckCircle size={12} className="text-primary flex-shrink-0" />{f}
                      </li>
                    ))}
                  </ul>
                  <Link href="/contact" className={`text-sm font-semibold ${s.color} inline-flex items-center gap-1.5 group-hover:gap-3 transition-all duration-200 mt-auto`}>
                    Learn more <ArrowRight size={14} />
                  </Link>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-24 px-4 sm:px-6 bg-muted/20 border-y border-border">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <SectionBadge className="mb-5">Process</SectionBadge>
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Our Delivery Process</h2>
            <p className="text-body max-w-2xl mx-auto">A proven, structured approach delivering exceptional software products on time and on budget.</p>
          </div>
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-5">
            {process.map((phase, index) => (
              <Card key={phase.step} className="p-7 relative group hover:border-primary/40 hover:-translate-y-1 transition-all duration-300">
                <div className="w-12 h-12 bg-gradient-primary rounded-xl flex items-center justify-center text-white font-bold text-sm mb-5 shadow-lg shadow-primary/25">
                  {phase.step}
                </div>
                <h3 className="font-semibold text-foreground mb-2">{phase.title}</h3>
                <p className="text-sm text-body leading-relaxed">{phase.desc}</p>
                {index < process.length - 1 && (
                  <div className="hidden md:block absolute -right-3 top-10 text-border z-10">
                    <ArrowRight size={18} />
                  </div>
                )}
              </Card>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Not Sure Where"
        titleGradient="to Start?"
        description="Schedule a free 30-minute consultation. We'll understand your needs and provide a clear roadmap — no strings attached."
        buttonText="Schedule Free Consultation"
      />
    </div>
  );
}
