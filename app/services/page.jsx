import Link from 'next/link';
import Image from 'next/image';
import { Code2, Cloud, Palette, Zap, Cpu, Bot, Wrench, Rocket, Share2, Target, MessageSquare, Video, ArrowRight, CheckCircle } from 'lucide-react';
import Card from '@/components/ui/Card';
import PageHero from '@/components/ui/PageHero';
import SectionBadge from '@/components/ui/SectionBadge';
import CTASection from '@/components/ui/CTASection';
import { connectDB } from '@/lib/db';
import Service from '@/models/Service';

export const revalidate = 3600;

export const metadata = {
  title: 'Services | Software Development, Digital Marketing & Creative',
  description: 'Smartvings offers end-to-end services: custom software, SaaS, cloud & DevOps, UI/UX design, social media marketing, performance marketing, video creation and more.',
  openGraph: {
    title: 'Smartvings Services | Software, Marketing & Creative',
    description: 'Full-service agency: custom software, SaaS, mobile apps, cloud, AI, social media marketing, performance ads, video editing. Free consultation.',
    url: 'https://smartvings.com/services',
  },
  alternates: { canonical: 'https://smartvings.com/services' },
};

const iconMap = { Code2, Rocket, Cloud, Cpu, Palette, Zap, Bot, Wrench, Share2, Target, MessageSquare, Video };

const colorMap = {
  primary: { text: 'text-primary',    bg: 'bg-primary/10',    border: 'border-primary/20' },
  orange:  { text: 'text-orange-400', bg: 'bg-orange-400/10', border: 'border-orange-400/20' },
  cyan:    { text: 'text-cyan',       bg: 'bg-cyan/10',       border: 'border-cyan/20' },
  purple:  { text: 'text-purple-400', bg: 'bg-purple-400/10', border: 'border-purple-400/20' },
  pink:    { text: 'text-pink-400',   bg: 'bg-pink-400/10',   border: 'border-pink-400/20' },
  yellow:  { text: 'text-yellow-400', bg: 'bg-yellow-400/10', border: 'border-yellow-400/20' },
  green:   { text: 'text-green-400',  bg: 'bg-green-400/10',  border: 'border-green-400/20' },
  red:     { text: 'text-red-400',    bg: 'bg-red-400/10',    border: 'border-red-400/20' },
  indigo:  { text: 'text-indigo-400', bg: 'bg-indigo-400/10', border: 'border-indigo-400/20' },
  rose:    { text: 'text-rose-400',   bg: 'bg-rose-400/10',   border: 'border-rose-400/20' },
  violet:  { text: 'text-violet-400', bg: 'bg-violet-400/10', border: 'border-violet-400/20' },
  amber:   { text: 'text-amber-400',  bg: 'bg-amber-400/10',  border: 'border-amber-400/20' },
};

async function getServices() {
  await connectDB();
  const services = await Service.find({ featured: true }).sort('order').lean();
  return JSON.parse(JSON.stringify(services));
}

const process = [
  { step: '01', title: 'Discovery & Planning', desc: 'Deep-dive into your goals and business context to define the right solution.' },
  { step: '02', title: 'Architecture & Design', desc: 'Technical architecture and UI/UX design before a single line of code is written.' },
  { step: '03', title: 'Agile Development', desc: 'Iterative development with weekly demos and full transparency.' },
  { step: '04', title: 'Launch & Scale', desc: 'Deployment, monitoring and ongoing support so your product grows seamlessly.' },
];

export default async function Services() {
  const services = await getServices();

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Smartvings Services',
    url: 'https://smartvings.com/services',
    itemListElement: services.map((s, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      item: {
        '@type': 'Service',
        name: s.title,
        description: s.description,
        url: 'https://smartvings.com/services',
        provider: { '@type': 'Organization', name: 'Smartvings', url: 'https://smartvings.com' },
        areaServed: 'Worldwide',
      },
    })),
  };

  return (
    <div className="min-h-screen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <PageHero
        badge="Services"
        align="center"
        title={<>End-to-End <span className="text-gradient">Software & Marketing</span> Services</>}
        subtitle="We provide a wide range of technology and marketing services to help businesses grow and scale."
      />

      {/* Services grid */}
      <section className="px-4 sm:px-6 pb-16 md:pb-24">
        <div className="container mx-auto max-w-7xl">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((s) => {
              const colors = colorMap[s.color] ?? colorMap.primary;
              const IconComponent = iconMap[s.icon] ?? Code2;
              return (
                <Card key={s._id} className="group hover:border-primary/30 hover:-translate-y-1 transition-all duration-300 flex flex-col overflow-hidden p-0">
                  <div className="relative h-44 overflow-hidden flex-shrink-0">
                    <Image
                      src={s.imageUrl}
                      alt={s.title}
                      fill
                      sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-card via-card/30 to-transparent" />
                    <div className="absolute bottom-3 left-4 flex items-center gap-2">
                      <div className={`w-8 h-8 ${colors.bg} border ${colors.border} rounded-lg flex items-center justify-center`}>
                        <span className={colors.text}><IconComponent size={16} /></span>
                      </div>
                      <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${colors.bg} ${colors.text} border ${colors.border} backdrop-blur-sm`}>
                        {s.category}
                      </span>
                    </div>
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <h3 className="text-base font-bold text-foreground mb-2">{s.title}</h3>
                    <p className="text-sm text-body leading-relaxed mb-4">{s.description}</p>
                    {s.features?.length > 0 && (
                      <ul className="space-y-1.5 flex-grow mb-5">
                        {s.features.map(f => (
                          <li key={f} className="flex items-center gap-2 text-xs text-body">
                            <CheckCircle size={12} className="text-primary flex-shrink-0" />{f}
                          </li>
                        ))}
                      </ul>
                    )}
                    <Link
                      href="/contact"
                      className={`text-sm font-semibold ${colors.text} inline-flex items-center gap-1.5 group-hover:gap-3 transition-all duration-200 mt-auto`}
                    >
                      Learn more <ArrowRight size={14} />
                    </Link>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-16 md:py-24 px-4 sm:px-6 bg-muted/20 border-y border-border">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-10 md:mb-16">
            <SectionBadge className="mb-5">Process</SectionBadge>
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Our Delivery Process</h2>
            <p className="text-body max-w-2xl mx-auto">A proven, structured approach delivering exceptional results on time and on budget.</p>
          </div>
          <div className="grid md:grid-cols-4 gap-5">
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
