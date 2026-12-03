import Link from 'next/link';
import Image from 'next/image';
import { cld } from '@/lib/cloudinary';
import { ArrowRight, Heart, Code, Shield, TrendingUp, Lightbulb, CheckCircle } from 'lucide-react';
import Button from '@/components/ui/button';
import Card from '@/components/ui/card';
import PageHero from '@/components/ui/PageHero';
import CTASection from '@/components/ui/CTASection';
import SectionBadge from '@/components/ui/SectionBadge';

export const metadata = {
  title: 'About Us | Expert Software Development Team Since 2016',
  description: 'Smartvings is a senior-engineer-only software & IT company founded in 2016. Meet the team behind 50+ projects across FinTech, HealthTech, SaaS and e-commerce.',
  openGraph: {
    title: 'About Smartvings | Expert Software Development & IT Services Team',
    description: 'Senior engineers delivering enterprise software since 2016. 10+ years · 50+ projects · 99% client retention.',
    url: '/about',
  },
  alternates: { canonical: '/about' },
};


const values = [
  { icon: <Code size={22} />, bg: 'bg-primary/10', color: 'text-primary', title: 'Engineering Excellence', desc: 'We write clean, maintainable, documented code. No shortcuts, no technical debt passed on to clients.' },
  { icon: <Heart size={22} />, bg: 'bg-red-500/10', color: 'text-red-600', title: 'Client Partnership', desc: "We treat every project as our own. When you succeed, we succeed — that is not a cliché, it is how we operate." },
  { icon: <Shield size={22} />, bg: 'bg-yellow-400/10', color: 'text-yellow-600', title: 'Radical Transparency', desc: 'Honest timelines, clear pricing, weekly demos, and direct communication. No surprises, ever.' },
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
        subtitle="Smartvings was founded with one mission: to build digital products that actually move the needle for businesses. We are engineers who care deeply about craft, quality, and real-world impact."
      />

      {/* Stats */}
      <section className="py-8 md:py-10 px-4 sm:px-6 bg-muted/20 border-y border-border">
        <div className="container mx-auto max-w-7xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {stats.map((s, i) => (
              <div key={i} className="text-center p-4 sm:p-6 bg-card border border-border rounded-2xl hover:border-primary/30 transition-colors">
                <p className={`text-3xl font-bold mb-1 ${s.color}`}>{s.value}</p>
                <p className="text-sm text-muted-foreground">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Studio imagery */}
      <section aria-label="Our studio" className="container py-section">
        <div className="grid gap-[calc(var(--gutter)*0.75)] md:grid-cols-2">
          {[
            { src: cld('about-office'), alt: 'A bright, modern software studio with large monitors and natural light' },
            { src: cld('about-collab'), alt: 'Team members collaborating over diagrams and laptops at a table' },
          ].map((img, n) => (
            <div key={img.src} className="relative aspect-[3/2] overflow-hidden rounded-2xl border shadow-card">
              <Image src={img.src} alt={img.alt} fill priority={n === 0} sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
            </div>
          ))}
        </div>
      </section>

      {/* Mission */}
      <section className="py-10 md:py-14 px-4 sm:px-6">
        <div className="container mx-auto max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-8 md:gap-10 items-center">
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
      <section className="py-10 md:py-14 px-4 sm:px-6 bg-muted/20 border-y border-border">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-6 md:mb-10">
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
      <section className="py-10 md:py-14 px-4 sm:px-6">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-6 md:mb-10">
            <SectionBadge className="mb-5">Journey</SectionBadge>
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Our Journey</h2>
            <p className="text-body">From a small freelance team to a full-service enterprise software studio</p>
          </div>
          <div className="relative">
            <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-primary/50 via-border to-transparent" />
            <div className="space-y-6">
              {milestones.map((m, i) => (
                <div key={i} className="flex gap-4 sm:gap-8 items-start">
                  <div className="flex-shrink-0 w-12 h-12 sm:w-16 sm:h-16 bg-gradient-primary rounded-xl flex items-center justify-center relative z-10 shadow-lg shadow-primary/25">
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

      {/* Why Choose Us */}
      <section className="py-10 md:py-14 px-4 sm:px-6 bg-muted/20 border-y border-border">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-6 md:mb-10">
            <SectionBadge className="mb-5">Why Us</SectionBadge>
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Why Businesses Choose <span className="text-gradient">Smartvings</span></h2>
            <p className="text-body max-w-2xl mx-auto">We are not just another agency. Here is what sets us apart from the competition.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              { icon: <Shield size={22} />, bg: 'bg-primary/10', color: 'text-primary', title: 'Senior-Only Execution', desc: 'Every project is handled by senior engineers and specialists — no juniors, no outsourcing, no handoffs to inexperienced staff.' },
              { icon: <CheckCircle size={22} />, bg: 'bg-cyan/10', color: 'text-cyan', title: 'No-Surprise Delivery', desc: 'Honest timelines, transparent pricing, and weekly demos. You always know exactly where your project stands.' },
              { icon: <TrendingUp size={22} />, bg: 'bg-green-400/10', color: 'text-green-600', title: 'Built to Scale', desc: 'We architect every solution for growth from day one — clean code, solid infrastructure, and zero technical debt passed on.' },
              { icon: <Lightbulb size={22} />, bg: 'bg-yellow-400/10', color: 'text-yellow-600', title: 'Domain Expertise', desc: 'Deep experience across FinTech, HealthTech, SaaS, e-commerce and digital marketing — we understand your industry.' },
              { icon: <Heart size={22} />, bg: 'bg-red-500/10', color: 'text-red-600', title: 'Full Ownership', desc: 'We treat your product like our own. Your success is our success — not a cliché, it is genuinely how we operate.' },
              { icon: <Code size={22} />, bg: 'bg-purple-400/10', color: 'text-purple-600', title: 'End-to-End Service', desc: 'From strategy and design to development, marketing and maintenance — one team, one vision, zero coordination overhead.' },
            ].map((item) => (
              <Card key={item.title} className="p-7 hover:border-primary/30 hover:-translate-y-1 transition-all duration-300">
                <div className={`w-12 h-12 ${item.bg} rounded-xl flex items-center justify-center mb-5`}>
                  <span className={item.color}>{item.icon}</span>
                </div>
                <h3 className="font-semibold text-foreground mb-2">{item.title}</h3>
                <p className="text-sm text-body leading-relaxed">{item.desc}</p>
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
