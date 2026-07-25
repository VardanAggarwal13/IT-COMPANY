export const revalidate = 3600;

export const metadata = {
  title: 'Smartvings | Custom Software Development & IT Services Company',
  description: 'Smartvings builds custom web apps, SaaS platforms, mobile apps & cloud solutions for startups and enterprises. 10+ years · 50+ projects · 99% client retention. Get a free quote today.',
  openGraph: {
    title: 'Smartvings | Custom Software Development & IT Services Company',
    description: 'Leading IT services company. Custom software, SaaS, cloud & digital transformation. 50+ enterprise projects delivered worldwide.',
    url: 'https://smartvings.com',
  },
  alternates: { canonical: 'https://smartvings.com' },
};

import Link from 'next/link';
import { ArrowRight, Check, Code2, Palette, Rocket, Users, Star, Shield, Cloud, Cpu, Zap, HeartHandshake, Bot, Wrench, Clock, Headphones, Share2, Target, MessageSquare, Video } from 'lucide-react';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import CTASection from '@/components/ui/CTASection';
import SectionBadge from '@/components/ui/SectionBadge';
import HeroVisual from '@/components/ui/HeroVisual';
import { connectDB } from '@/lib/db';
import Testimonial from '@/models/Testimonial';
import Service from '@/models/Service';

// Map icon name strings (stored in DB) to Lucide components
const iconMap = { Code2, Rocket, Cloud, Cpu, Palette, Zap, Bot, Wrench, Share2, Target, MessageSquare, Video };

// Map color name (stored in DB) to Tailwind classes
const colorMap = {
  primary: { color: 'text-primary',     bg: 'bg-primary/10',     border: 'border-primary/20' },
  orange:  { color: 'text-orange-400',  bg: 'bg-orange-400/10',  border: 'border-orange-400/20' },
  cyan:    { color: 'text-cyan',        bg: 'bg-cyan/10',        border: 'border-cyan/20' },
  purple:  { color: 'text-purple',      bg: 'bg-purple/10',      border: 'border-purple/20' },
  pink:    { color: 'text-pink-400',    bg: 'bg-pink-400/10',    border: 'border-pink-400/20' },
  yellow:  { color: 'text-yellow-400',  bg: 'bg-yellow-400/10',  border: 'border-yellow-400/20' },
  green:   { color: 'text-green-400',   bg: 'bg-green-400/10',   border: 'border-green-400/20' },
  red:     { color: 'text-red-400',     bg: 'bg-red-400/10',     border: 'border-red-400/20' },
  indigo:  { color: 'text-indigo-400',  bg: 'bg-indigo-400/10',  border: 'border-indigo-400/20' },
  rose:    { color: 'text-rose-400',    bg: 'bg-rose-400/10',    border: 'border-rose-400/20' },
  violet:  { color: 'text-violet-400',  bg: 'bg-violet-400/10',  border: 'border-violet-400/20' },
  amber:   { color: 'text-amber-400',   bg: 'bg-amber-400/10',   border: 'border-amber-400/20' },
};

async function getTestimonials() {
  try {
    await connectDB();
    const list = await Testimonial.find({ featured: true }).sort('order').limit(3).lean();
    return JSON.parse(JSON.stringify(list));
  } catch { return []; }
}

async function getServices() {
  try {
    await connectDB();
    const list = await Service.find({ featured: true }).sort('order').lean();
    return JSON.parse(JSON.stringify(list));
  } catch { return []; }
}


const stats = [
  { value: '10+', label: 'Years of Experience', color: '#5266FF', track: '#1A1F47' },
  { value: '50+', label: 'Projects Delivered', color: '#22B5DE', track: '#0D2030' },
  { value: '30+', label: 'Happy Clients', color: '#8B5CF6', track: '#1A1040' },
  { value: '99%', label: 'Client Retention', color: '#4CB891', track: '#0A2820' },
];

const whyUs = [
  {
    icon: <Users size={22} />, bg: 'bg-primary/10', color: 'text-primary',
    title: 'Senior Engineers Only',
    desc: 'No juniors, no outsourcing. Every project is built by engineers with 5–10 years of real-world experience.',
  },
  {
    icon: <Clock size={22} />, bg: 'bg-cyan/10', color: 'text-cyan',
    title: 'Weekly Demo Calls',
    desc: 'Every week we show you exactly what was built. No status emails — you see the actual product in action.',
  },
  {
    icon: <Shield size={22} />, bg: 'bg-purple/10', color: 'text-purple',
    title: 'Fixed-Price Contracts',
    desc: 'Clear scope, clear pricing. You know the exact cost before we write a single line of code. No surprises.',
  },
  {
    icon: <Headphones size={22} />, bg: 'bg-green-400/10', color: 'text-green-400',
    title: '12-Month Free Support',
    desc: 'Every delivery includes a full year of bug fixes and minor updates. Your launch is just the beginning.',
  },
];

const process = [
  { n: '01', title: 'Discovery', desc: 'Deep-dive into your goals, users and business context.' },
  { n: '02', title: 'Planning', desc: 'Strategy map, tech stack, and detailed project roadmap.' },
  { n: '03', title: 'Design', desc: 'UI/UX design and component system before any code.' },
  { n: '04', title: 'Development', desc: 'Agile sprints with demos every week, full transparency.' },
  { n: '05', title: 'Testing', desc: 'QA, performance, security and cross-device testing.' },
  { n: '06', title: 'Deployment', desc: 'Launch to production with monitoring and alerting.' },
  { n: '07', title: 'Support', desc: 'Ongoing support, updates and continuous improvements.' },
];

const industries = ['FinTech', 'HealthTech', 'E-Commerce', 'SaaS', 'EdTech', 'Logistics'];
const trustBadges = ['Senior Engineers', 'Fixed Pricing', 'NDA Protected', 'Weekly Updates', 'On-Time Delivery'];

export default async function Home() {
  const [testimonials, services] = await Promise.all([getTestimonials(), getServices()]);

  return (
    <div className="min-h-screen">

      {/* ─── HERO ──────────────────────────────── */}
      <section className="relative overflow-hidden pt-28 sm:pt-36 pb-16 sm:pb-20 px-4 sm:px-6">
        <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-primary/8 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-cyan/6 rounded-full blur-[120px] pointer-events-none" />

        <div className="container mx-auto max-w-7xl relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-primary/10 border border-primary/25 rounded-full mb-4 sm:mb-8">
                <span className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse flex-shrink-0" />
                <span className="text-[10px] sm:text-xs font-semibold text-primary tracking-normal sm:tracking-wide uppercase whitespace-nowrap">Trusted by 30+ Clients</span>
              </div>

              <h1 className="text-[26px] sm:text-5xl md:text-6xl lg:text-[64px] font-bold text-foreground leading-[1.1] sm:leading-[1.05] mb-4 sm:mb-6">
                We Build Software<br />
                <span className="text-gradient">That Scales</span><br />
                Your Business
              </h1>

              <p className="text-sm sm:text-lg text-body leading-relaxed mb-5 sm:mb-8 max-w-lg">
                From MVP to enterprise — Smartvings delivers custom web apps, SaaS platforms and cloud solutions with senior engineering, full transparency, and fixed pricing.
              </p>

              <div className="flex gap-2 sm:gap-3 mb-5 sm:mb-10">
                <Link href="/contact" className="flex-shrink-0">
                  <Button size="lg" className="gap-1.5 !px-3 !text-sm !h-10 sm:!px-7 sm:!text-[15px] sm:!h-12">
                    <span className="sm:hidden">Start Project</span>
                    <span className="hidden sm:inline">Start Your Project</span>
                    <ArrowRight size={14} />
                  </Button>
                </Link>
                <Link href="/portfolio" className="flex-shrink-0">
                  <Button variant="outline" size="lg" className="!px-3 !text-sm !h-10 sm:!px-7 sm:!text-[15px] sm:!h-12">View Our Work</Button>
                </Link>
              </div>

              <div className="flex flex-wrap gap-2">
                {trustBadges.map(b => (
                  <span key={b} className="flex items-center gap-1.5 text-xs text-body px-3 py-1.5 bg-muted border border-border rounded-full whitespace-nowrap">
                    <Check size={10} className="text-success flex-shrink-0" /> {b}
                  </span>
                ))}
              </div>
            </div>

            <div className="relative hidden lg:block">
              <HeroVisual />
            </div>
          </div>
        </div>
      </section>

      {/* ─── INDUSTRIES BAR ───────────────────── */}
      <section className="py-10 px-4 sm:px-6 border-y border-border bg-muted/30">
        <div className="container mx-auto max-w-7xl">
          <p className="text-center text-[10px] sm:text-xs text-muted-foreground uppercase tracking-[0.2em] mb-5">Industries We Serve</p>
          <div className="grid grid-cols-3 sm:flex sm:flex-wrap sm:justify-center gap-3 sm:gap-4 md:gap-8 lg:gap-16">
            {industries.map(name => (
              <span key={name} className="text-xs sm:text-sm font-bold text-muted-foreground/60 hover:text-muted-foreground transition-colors tracking-normal sm:tracking-wider uppercase text-center">{name}</span>
            ))}
          </div>
        </div>
      </section>

      {/* ─── ABOUT SNAPSHOT ───────────────────── */}
      <section className="py-16 md:py-24 px-4 sm:px-6">
        <div className="container mx-auto max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-8 md:gap-16 items-center">
            <div>
              <SectionBadge className="mb-6">About Us</SectionBadge>
              <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold text-foreground mb-6">
                A Team of Engineers <span className="text-gradient-blue">Who Ship Great Products</span>
              </h2>
              <p className="text-body leading-relaxed mb-6">
                We are a focused software development studio — not a body-shop agency. We take on a select number of projects each quarter so every client gets our full attention and senior-level engineering.
              </p>
              <ul className="space-y-3 mb-8">
                {[
                  '10+ years building enterprise software',
                  'Senior engineers with 5–10 years avg. experience',
                  'Clients across US, UK, and India',
                  '99% client retention — most hire us again',
                ].map(item => (
                  <li key={item} className="flex items-center gap-3 text-body">
                    <div className="w-5 h-5 bg-primary/10 border border-primary/25 rounded-full flex items-center justify-center flex-shrink-0">
                      <Check size={11} className="text-primary" />
                    </div>
                    {item}
                  </li>
                ))}
              </ul>
              <Link href="/about" className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:gap-3 transition-all duration-200">
                Meet Our Team <ArrowRight size={15} />
              </Link>
            </div>

            <div className="relative">
              <div className="relative rounded-3xl overflow-hidden border border-border aspect-[4/3]">
                <img
                  src="/images/about/team.jpg"
                  alt="Smartvings team collaborating"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/10 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center gap-3 px-4 py-3 bg-card/90 backdrop-blur-md rounded-2xl border border-border shadow-xl">
                  <div className="w-9 h-9 flex-shrink-0 bg-gradient-primary rounded-xl flex items-center justify-center shadow-md shadow-primary/30">
                    <HeartHandshake size={17} className="text-white" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs sm:text-sm font-bold text-foreground leading-tight">Client-First Approach</p>
                    <p className="text-[10px] sm:text-xs text-body leading-tight mt-0.5">Your success is our success</p>
                    <div className="flex items-center gap-1 mt-1">
                      <div className="w-1.5 h-1.5 bg-success rounded-full animate-pulse" />
                      <span className="text-[10px] text-success font-semibold">Available</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute -top-4 -right-4 w-32 h-32 bg-primary/15 rounded-full blur-2xl pointer-events-none" />
              <div className="absolute -bottom-4 -left-4 w-24 h-24 bg-cyan/10 rounded-full blur-2xl pointer-events-none" />
            </div>
          </div>
        </div>
      </section>

      {/* ─── SERVICES ─────────────────────────── */}
      <section className="py-16 md:py-24 px-4 sm:px-6 bg-muted/20 border-y border-border">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-10 md:mb-16">
            <SectionBadge className="mb-5">What We Do</SectionBadge>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4">End-to-End Services to Build, <span className="text-gradient">Market and Scale</span> Your Business</h2>
            <p className="text-body max-w-2xl mx-auto">From custom software to social media marketing, paid ads and video creation — we cover every stage of your digital growth journey.</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
            {services.map(s => {
              const cls = colorMap[s.color] || colorMap.primary;
              const IconComp = iconMap[s.icon] || Code2;
              return (
                <Card key={s._id || s.title} className="group gradient-border hover:-translate-y-1.5 transition-all duration-300 cursor-pointer overflow-hidden p-0">
                  <div className="relative h-36 overflow-hidden">
                    <img src={s.imageUrl || '/images/services/software-dev.jpg'} alt={s.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" width={400} height={144} />
                    <div className="absolute inset-0 bg-gradient-to-t from-card via-card/20 to-transparent" />
                    <div className={`absolute bottom-3 left-3 w-8 h-8 ${cls.bg} border ${cls.border} rounded-lg flex items-center justify-center`}>
                      <span className={cls.color}><IconComp size={18} /></span>
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 className="font-bold text-foreground mb-1.5 text-sm">{s.title}</h3>
                    <p className="text-xs text-body leading-relaxed mb-3">{s.description}</p>
                    <Link href="/services" className={`text-xs font-semibold ${cls.color} inline-flex items-center gap-1.5 group-hover:gap-2.5 transition-all duration-200`}>
                      Learn more <ArrowRight size={12} />
                    </Link>
                  </div>
                </Card>
              );
            })}
          </div>

          <div className="text-center">
            <Link href="/services">
              <Button size="lg" variant="outline" className="gap-2">View All Services <ArrowRight size={16} /></Button>
            </Link>
          </div>
        </div>
      </section>

      {/* ─── STATS ────────────────────────────── */}
      <section className="py-10 md:py-16 px-4 sm:px-6">
        <div className="container mx-auto max-w-7xl">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((s, i) => (
              <Card key={i} className="p-5 sm:p-8 text-center gradient-border group hover:-translate-y-1 transition-all duration-300">
                <div className="relative w-24 h-24 mx-auto mb-5">
                  <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
                    <circle cx="50" cy="50" r="44" fill="none" stroke={s.track} strokeWidth="6" />
                    <circle cx="50" cy="50" r="44" fill="none" stroke={s.color} strokeWidth="6"
                      strokeLinecap="round" strokeDasharray="276" strokeDashoffset="70"
                      style={{ filter: `drop-shadow(0 0 6px ${s.color})` }} />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-2xl font-bold text-foreground">{s.value}</span>
                  </div>
                </div>
                <p className="text-sm text-body font-medium">{s.label}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ─── WHY US ───────────────────────────── */}
      <section className="py-16 md:py-24 px-4 sm:px-6 bg-muted/20 border-y border-border">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-10 md:mb-14">
            <SectionBadge className="mb-5">Why Smartvings</SectionBadge>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4">
              What Makes Us <span className="text-gradient">Different</span>
            </h2>
            <p className="text-body max-w-2xl mx-auto">
              There are thousands of dev agencies. Here is what makes clients choose us — and come back.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {whyUs.map(w => (
              <div key={w.title} className="p-5 md:p-7 rounded-2xl border border-border bg-card hover:border-primary/40 hover:-translate-y-1 transition-all duration-300 group">
                <div className={`w-12 h-12 ${w.bg} rounded-xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-200`}>
                  <span className={w.color}>{w.icon}</span>
                </div>
                <h3 className="font-bold text-foreground mb-2">{w.title}</h3>
                <p className="text-sm text-body leading-relaxed">{w.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── PROCESS ──────────────────────────── */}
      <section className="py-16 md:py-24 px-4 sm:px-6">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-10 md:mb-16">
            <SectionBadge className="mb-5">How We Work</SectionBadge>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4">Our Development <span className="text-gradient">Process</span></h2>
            <p className="text-body max-w-xl mx-auto">A proven, structured process that ensures quality delivery every time.</p>
          </div>

          <div className="relative">
            <div className="hidden lg:block absolute top-5 left-[calc(100%/14)] right-[calc(100%/14)] h-0.5 bg-gradient-to-r from-primary via-cyan to-primary opacity-30" />
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
              {process.map((step, i) => (
                <div key={i} className="text-center group">
                  <div className="relative flex justify-center mb-5">
                    <div className="w-10 h-10 rounded-full bg-gradient-primary flex items-center justify-center text-white text-xs font-bold shadow-lg shadow-primary/30 group-hover:shadow-primary/50 group-hover:scale-110 transition-all duration-300 relative z-10">
                      {step.n}
                    </div>
                    <div className="absolute inset-0 flex justify-center">
                      <div className="w-10 h-10 rounded-full border border-primary/30 animate-pulse-ring" />
                    </div>
                  </div>
                  <h3 className="text-sm font-bold text-foreground mb-1.5">{step.title}</h3>
                  <p className="text-xs text-body leading-relaxed">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── TESTIMONIALS ─────────────────────── */}
      <section className="py-16 md:py-24 px-4 sm:px-6 bg-muted/20 border-y border-border">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-10 md:mb-16">
            <SectionBadge className="mb-5">Client Stories</SectionBadge>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4">What Our <span className="text-gradient">Clients Say</span></h2>
            <p className="text-body max-w-xl mx-auto">Don&apos;t take our word for it — here is what the people who hired us have to say.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6 mb-10">
            {testimonials.map((t, i) => (
              <Card key={t._id || i} className="p-5 md:p-7 gradient-border hover:-translate-y-1 transition-all duration-300 flex flex-col">
                <div className="flex gap-0.5 mb-5">
                  {Array.from({ length: t.rating || 5 }).map((_, j) => (
                    <Star key={j} size={14} className="text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <p className="text-body text-sm leading-relaxed mb-6 italic flex-1">&ldquo;{t.message}&rdquo;</p>
                <div className="flex items-center gap-3 pt-5 border-t border-border">
                  <div className="w-10 h-10 bg-gradient-primary rounded-xl flex items-center justify-center text-white text-sm font-bold shadow-md shadow-primary/20 flex-shrink-0">
                    {t.name?.[0] || '?'}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-foreground">{t.name}</p>
                    <p className="text-xs text-body">{t.designation}{t.company ? `, ${t.company}` : ''}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
          <div className="text-center">
            <Link href="/about#testimonials">
              <Button variant="outline" size="lg" className="gap-2">Read More Reviews <ArrowRight size={16} /></Button>
            </Link>
          </div>
        </div>
      </section>

      <CTASection
        title="Ready to Build Something"
        titleGradient="Amazing?"
        description="We take on a limited number of projects each quarter to ensure quality. Let's discuss your project today."
        buttonText="Start Your Project"
        secondaryText="View Our Work"
        secondaryHref="/portfolio"
      />
    </div>
  );
}
