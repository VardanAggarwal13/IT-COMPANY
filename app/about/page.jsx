import Link from 'next/link';
import { ArrowRight, Users, Heart, Code, Shield, TrendingUp, Lightbulb, Linkedin, CheckCircle } from 'lucide-react';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import PageHero from '@/components/ui/PageHero';
import CTASection from '@/components/ui/CTASection';
import SectionBadge from '@/components/ui/SectionBadge';

export const metadata = {
  title: 'About Us — Our Story, Mission & Team',
  description: 'Meet the DevsFusion team — senior engineers and designers who have delivered 50+ enterprise software projects. Learn about our mission, values, and how we work.',
  openGraph: {
    title: 'About DevsFusion | Enterprise Software Development Team',
    description: 'Senior engineers and designers delivering enterprise software since 2016. 50+ projects, 99% client retention.',
  },
  alternates: { canonical: 'https://devsfusion.com/about' },
};

const team = [
  {
    name: 'AnmolDeep Singh',
    role: 'CEO & Founder',
    bio: 'Visionary leader with 10+ years of experience building and scaling tech-driven businesses. Drives company strategy, client relationships and long-term growth across software and digital marketing.',
    initial: 'A',
    color: 'from-primary to-accent',
    skills: ['Leadership', 'Strategy', 'Growth'],
    linkedin: '#',
  },
  {
    name: 'Vardan Aggarwal',
    role: 'CTO & Lead Architect',
    bio: 'Expert in full-stack architecture and modern UI/UX. Leads all technical decisions, ensuring every product is scalable, secure and built to the highest engineering standards.',
    initial: 'V',
    color: 'from-cyan to-primary',
    skills: ['Docker', 'Redis', 'AWS', 'System Design'],
    linkedin: '#',
  },
  {
    name: 'Paramjeet Singh',
    role: 'Business Development Manager',
    bio: 'Drives new partnerships, client acquisition and revenue growth. Bridges the gap between client needs and our delivery team to ensure every engagement starts on the right foot.',
    initial: 'P',
    color: 'from-green-500 to-cyan',
    skills: ['Client Relations', 'Sales', 'Strategy'],
    linkedin: '#',
  },
  {
    name: 'Karan Dhami',
    role: 'Lead Video Editor & Creative Head',
    bio: 'Leads all video production, editing and creative content strategy. Specialises in short-form reels, brand storytelling, motion graphics and ad creatives that drive real engagement.',
    initial: 'K',
    color: 'from-violet-500 to-pink-500',
    skills: ['Premiere Pro', 'After Effects', 'Content Strategy'],
    linkedin: '#',
  },
];

const values = [
  { icon: <Code size={22} />, bg: 'bg-primary/10', color: 'text-primary', title: 'Engineering Excellence', desc: 'We write clean, maintainable, documented code. No shortcuts, no technical debt passed on to clients.' },
  { icon: <Heart size={22} />, bg: 'bg-red-500/10', color: 'text-red-400', title: 'Client Partnership', desc: "We treat every project as our own. When you succeed, we succeed — that is not a cliché, it is how we operate." },
  { icon: <Shield size={22} />, bg: 'bg-yellow-400/10', color: 'text-yellow-400', title: 'Radical Transparency', desc: 'Honest timelines, clear pricing, weekly demos, and direct communication. No surprises, ever.' },
  { icon: <TrendingUp size={22} />, bg: 'bg-cyan/10', color: 'text-cyan', title: 'Growth Mindset', desc: 'We stay ahead of technology so your products never fall behind. Continuous learning is non-negotiable.' },
];

const milestones = [
  { year: '2016', title: 'Founded', desc: 'Started as a two-person freelance team, building web applications for local businesses.' },
  { year: '2018', title: 'First Enterprise Client', desc: 'Landed our first large-scale client — a FinTech company that needed a real-time trading platform rebuilt from scratch.' },
  { year: '2020', title: 'SaaS Specialisation', desc: 'Pivoted to specialise in SaaS product development and cloud-native architecture.' },
  { year: '2022', title: 'Full-Service Studio', desc: 'Scaled to a full team covering development, design, DevOps, and strategic consulting.' },
  { year: '2024', title: '50+ Projects Delivered', desc: 'Crossed 50 successful project deliveries across 15+ industries and 3 continents.' },
];

const stats = [
  { value: '10+', label: 'Years in Business', color: 'text-primary' },
  { value: '50+', label: 'Projects Delivered', color: 'text-cyan' },
  { value: '30+', label: 'Happy Clients', color: 'text-purple' },
  { value: '12+', label: 'Team Members', color: 'text-foreground' },
];

const techStack = [
  { category: 'Frontend', items: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Vue.js'] },
  { category: 'Backend', items: ['Node.js', 'Python', 'Express', 'GraphQL', 'REST APIs'] },
  { category: 'Database', items: ['MongoDB', 'PostgreSQL', 'Redis', 'Prisma', 'Mongoose'] },
  { category: 'Cloud & DevOps', items: ['AWS', 'GCP', 'Docker', 'Kubernetes', 'CI/CD'] },
];

export default function About() {
  return (
    <div className="min-h-screen">
      <PageHero
        badge="Our Story"
        align="center"
        title={<>Built by Engineers, <span className="text-gradient">For Businesses</span></>}
        subtitle="DevsFusion was founded with one mission: to build digital products that actually move the needle for businesses. We are engineers who care deeply about craft, quality, and real-world impact."
      />

      {/* Stats */}
      <section className="py-16 px-4 sm:px-6 bg-muted/20 border-y border-border">
        <div className="container mx-auto max-w-7xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {stats.map((s, i) => (
              <div key={i} className="text-center p-6 bg-card border border-border rounded-2xl hover:border-primary/30 transition-colors">
                <p className={`text-3xl font-bold mb-1 ${s.color}`}>{s.value}</p>
                <p className="text-sm text-muted-foreground">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-24 px-4 sm:px-6">
        <div className="container mx-auto max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <SectionBadge className="mb-6"><Lightbulb size={12} /> Our Mission</SectionBadge>
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-6">We Turn Complex Problems Into <span className="text-gradient">Elegant Solutions</span></h2>
              <p className="text-body leading-relaxed mb-5">Our mission is to be the most trusted technology partner for ambitious businesses. We believe great software should be reliable, scalable, and a pleasure to use.</p>
              <p className="text-body leading-relaxed mb-8">We work with a focused set of clients so every project gets our full attention. We understand your business context, challenge assumptions, and build solutions that create lasting value.</p>
              <div className="space-y-3 mb-8">
                {['We never outsource your project to third parties', 'Every client gets a dedicated senior engineer', 'We write code we would be proud to maintain ourselves'].map(item => (
                  <div key={item} className="flex items-center gap-3">
                    <CheckCircle size={16} className="text-primary flex-shrink-0" />
                    <span className="text-sm text-body">{item}</span>
                  </div>
                ))}
              </div>
              <Link href="/contact"><Button size="lg">Work With Us <ArrowRight className="ml-2" size={18} /></Button></Link>
            </div>

            {/* Tech stack visual */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {techStack.map(t => (
                <div key={t.category} className="p-5 rounded-2xl border border-border bg-card hover:border-primary/30 transition-colors">
                  <p className="text-xs font-bold uppercase tracking-widest text-primary mb-3">{t.category}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {t.items.map(item => (
                      <span key={item} className="text-xs px-2 py-1 bg-muted border border-border rounded-lg text-muted-foreground font-mono">{item}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 px-4 sm:px-6 bg-muted/20 border-y border-border">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <SectionBadge className="mb-5">Values</SectionBadge>
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">What We Stand For</h2>
            <p className="text-body max-w-2xl mx-auto">The principles that guide every decision, every project, and every line of code we write.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {values.map((v) => (
              <Card key={v.title} className="p-7 hover:border-primary/30 hover:-translate-y-1 transition-all duration-300">
                <div className={`w-12 h-12 ${v.bg} rounded-xl flex items-center justify-center mb-5`}>
                  <span className={v.color}>{v.icon}</span>
                </div>
                <h3 className="font-semibold text-foreground mb-2">{v.title}</h3>
                <p className="text-sm text-body leading-relaxed">{v.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 px-4 sm:px-6">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-16">
            <SectionBadge className="mb-5">Journey</SectionBadge>
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Our Journey</h2>
            <p className="text-body">From a small freelance team to a full-service enterprise software studio</p>
          </div>
          <div className="relative">
            <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-primary/50 via-border to-transparent" />
            <div className="space-y-6">
              {milestones.map((m, i) => (
                <div key={i} className="flex gap-4 sm:gap-8 items-start">
                  <div className="flex-shrink-0 w-16 h-16 bg-gradient-primary rounded-xl flex items-center justify-center relative z-10 shadow-lg shadow-primary/25">
                    <span className="text-xs font-bold text-white">{m.year}</span>
                  </div>
                  <Card className="flex-1 p-5 hover:border-primary/30 transition-colors">
                    <h3 className="font-semibold text-foreground mb-1">{m.title}</h3>
                    <p className="text-sm text-body">{m.desc}</p>
                  </Card>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-24 px-4 sm:px-6 bg-muted/20 border-y border-border">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <SectionBadge className="mb-5"><Users size={12} /> The Team</SectionBadge>
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">People Behind the Products</h2>
            <p className="text-body max-w-2xl mx-auto">A small, focused team of senior engineers, designers, and strategists — each with deep expertise in their domain.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((m) => (
              <Card key={m.name} className="p-7 hover:border-primary/30 hover:-translate-y-1 transition-all duration-300 flex flex-col">
                <div className="flex items-start justify-between mb-5">
                  <div className={`w-14 h-14 bg-gradient-to-br ${m.color} rounded-2xl flex items-center justify-center text-xl font-bold text-white shadow-lg flex-shrink-0`}>
                    {m.initial}
                  </div>
                  <a href={m.linkedin} aria-label={`${m.name} on LinkedIn`}
                    className="w-8 h-8 bg-muted border border-border rounded-lg flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/40 transition-all">
                    <Linkedin size={14} />
                  </a>
                </div>
                <h3 className="font-bold text-foreground mb-0.5">{m.name}</h3>
                <p className="text-xs text-primary mb-3 font-semibold">{m.role}</p>
                <p className="text-xs text-body leading-relaxed mb-4 flex-1">{m.bio}</p>
                <div className="flex flex-wrap gap-1.5 pt-4 border-t border-border">
                  {m.skills.map(s => (
                    <span key={s} className="text-[10px] px-2 py-0.5 bg-muted border border-border rounded-md text-muted-foreground font-mono">{s}</span>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Ready to Work"
        titleGradient="Together?"
        description="We take on a limited number of projects each quarter to ensure quality. Let's discuss if we're the right fit."
        buttonText="Get In Touch"
      />
    </div>
  );
}
