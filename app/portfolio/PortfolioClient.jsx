'use client';
import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ExternalLink, Github, ArrowRight, TrendingUp, Star } from 'lucide-react';
import Link from 'next/link';
import Card from '@/components/ui/Card';
import PageHero from '@/components/ui/PageHero';
import CTASection from '@/components/ui/CTASection';

const sampleProjects = [
  {
    _id: '1', title: 'FinNext Trading Platform',
    description: 'Real-time trading platform with advanced charts, live order book, portfolio tracking and automated price alerts for 50K+ active traders.',
    imageLink: '/images/portfolio/fintech.jpg', techStack: ['React', 'Node.js', 'WebSocket', 'PostgreSQL'],
    liveLink: '#', category: 'FinTech', year: '2024', result: '50K+ Active Traders', featured: true,
  },
  {
    _id: '2', title: 'ShopGrid E-Commerce Platform',
    description: 'Full-featured online marketplace with real-time inventory, multi-currency checkout and AI-powered product recommendations.',
    imageLink: '/images/portfolio/ecommerce.jpg', techStack: ['Next.js', 'MongoDB', 'Stripe', 'Redis'],
    liveLink: '#', category: 'E-Commerce', year: '2024', result: '3× Revenue Growth',
  },
  {
    _id: '3', title: 'HealthPace Patient Dashboard',
    description: 'HIPAA-compliant patient management with EHR integration, billing automation and telemedicine video calls.',
    imageLink: '/images/portfolio/healthcare.jpg', techStack: ['React', 'TypeScript', 'PostgreSQL', 'WebRTC'],
    liveLink: '#', category: 'HealthTech', year: '2024', result: '40% Faster Workflows', featured: true,
  },
  {
    _id: '4', title: 'ProTrack SaaS Platform',
    description: 'Multi-tenant project management SaaS with Kanban, Gantt charts, time tracking, invoicing and team collaboration tools.',
    imageLink: '/images/portfolio/project-mgmt.jpg', techStack: ['Vue.js', 'Python', 'PostgreSQL', 'Stripe'],
    liveLink: '#', category: 'SaaS', year: '2024', result: '2K+ Paid Subscribers',
  },
  {
    _id: '5', title: 'LearnNow EdTech Platform',
    description: 'Interactive learning platform with live classes, course builder, quiz engine, certificate generation and student analytics.',
    imageLink: '/images/portfolio/edtech.jpg', techStack: ['React', 'Node.js', 'MongoDB', 'WebRTC'],
    liveLink: '#', category: 'EdTech', year: '2023', result: '15K+ Enrolled Students',
  },
  {
    _id: '6', title: 'FleetPulse Logistics System',
    description: 'End-to-end logistics with real-time GPS, route optimisation, driver management and vehicle health monitoring.',
    imageLink: '/images/portfolio/logistics.jpg', techStack: ['React', 'Node.js', 'MongoDB', 'Google Maps'],
    liveLink: '#', category: 'Logistics', year: '2023', result: '30% Cost Reduction',
  },
  {
    _id: '7', title: 'LuxStay Real Estate Portal',
    description: 'Premium real estate platform with advanced property search, virtual tours, mortgage calculator and full agent CRM.',
    imageLink: '/images/portfolio/realestate.jpg', techStack: ['Next.js', 'Tailwind CSS', 'Node.js', 'MongoDB'],
    liveLink: '#', category: 'Web Development', year: '2024', result: '5× Lead Generation', featured: true,
  },
  {
    _id: '8', title: 'DineEasy Restaurant Platform',
    description: 'Restaurant management web app with online ordering, table reservations, kitchen display system and customer loyalty programme.',
    imageLink: '/images/portfolio/restaurant.jpg', techStack: ['React', 'Node.js', 'PostgreSQL', 'Stripe'],
    liveLink: '#', category: 'Web Development', year: '2023', result: '60% More Orders',
  },
  {
    _id: '9', title: 'AnalytIQ SaaS Dashboard',
    description: 'White-label analytics SaaS with multi-tenant architecture, real-time data pipelines and embeddable chart widgets.',
    imageLink: '/images/portfolio/saas.jpg', techStack: ['React', 'Python', 'PostgreSQL', 'Stripe'],
    liveLink: '#', category: 'SaaS', year: '2024', result: '$120K MRR at Launch',
  },
  {
    _id: '10', title: 'FreshBrew Social Media Growth',
    description: '6-month social media campaign for a D2C coffee brand — content strategy, daily posting, community management and influencer partnerships.',
    imageLink: '/images/portfolio/social-campaign.jpg', techStack: ['Instagram', 'Facebook', 'TikTok', 'Canva'],
    liveLink: '#', category: 'Social Media', year: '2024', result: '300% Follower Growth', featured: true,
  },
  {
    _id: '11', title: 'FitLife Meta Ads Campaign',
    description: 'Performance Meta advertising for a fitness brand — audience segmentation, A/B creative testing and retargeting funnels.',
    imageLink: '/images/portfolio/meta-campaign.jpg', techStack: ['Meta Ads', 'Canva', 'Google Analytics'],
    liveLink: '#', category: 'Digital Marketing', year: '2024', result: '4.2× ROAS',
  },
  {
    _id: '12', title: 'TechTalk YouTube Channel Relaunch',
    description: 'Full video production and channel strategy — scripting, editing, motion graphics, thumbnails and YouTube SEO optimisation.',
    imageLink: '/images/portfolio/video-project.jpg', techStack: ['Premiere Pro', 'After Effects', 'YouTube SEO'],
    liveLink: '#', category: 'Video & Creative', year: '2023', result: '50K Subs in 4 Months',
  },
];

const categoryColors = {
  'FinTech':          'text-primary bg-primary/10 border-primary/20',
  'E-Commerce':       'text-orange-400 bg-orange-400/10 border-orange-400/20',
  'HealthTech':       'text-green-400 bg-green-400/10 border-green-400/20',
  'SaaS':             'text-cyan bg-cyan/10 border-cyan/20',
  'EdTech':           'text-yellow-400 bg-yellow-400/10 border-yellow-400/20',
  'Logistics':        'text-purple bg-purple/10 border-purple/20',
  'Web Development':  'text-pink-400 bg-pink-400/10 border-pink-400/20',
  'Social Media':     'text-rose-400 bg-rose-400/10 border-rose-400/20',
  'Digital Marketing':'text-amber-400 bg-amber-400/10 border-amber-400/20',
  'Video & Creative': 'text-violet-400 bg-violet-400/10 border-violet-400/20',
};

const stats = [
  { value: '50+', label: 'Projects Delivered' },
  { value: '30+', label: 'Happy Clients' },
  { value: '10+', label: 'Industries Served' },
  { value: '99%', label: 'Client Retention' },
];

const filterOrder = [
  'All Projects', 'Web Development', 'SaaS', 'Social Media',
  'Digital Marketing', 'FinTech', 'E-Commerce', 'HealthTech',
  'EdTech', 'Video & Creative', 'Logistics',
];

export default function PortfolioClient() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('All Projects');

  useEffect(() => {
    fetch('/api/projects')
      .then(r => r.json())
      .then(data => {
        const dbProjects = data.data ?? [];
        // Use DB projects only when there are enough real entries; otherwise show samples
        setProjects(dbProjects.length >= 6 ? dbProjects : sampleProjects);
      })
      .catch(() => setProjects(sampleProjects))
      .finally(() => setLoading(false));
  }, []);

  const projectCategories = new Set(projects.map(p => p.category).filter(Boolean));
  const availableFilters = filterOrder.filter(f => f === 'All Projects' || projectCategories.has(f));
  const filtered = filter === 'All Projects' ? projects : projects.filter(p => p.category === filter);

  return (
    <div className="min-h-screen">
      <PageHero
        badge="Portfolio"
        align="center"
        title={<>Delivering Results for Our <span className="text-gradient">Amazing Clients</span></>}
        subtitle="From enterprise software and SaaS platforms to social media campaigns and video production — explore the work we're proud of."
      />

      {/* Stats bar */}
      <section className="py-12 px-4 sm:px-6 border-y border-border bg-muted/30">
        <div className="container mx-auto max-w-7xl">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
            {stats.map(s => (
              <div key={s.label}>
                <p className="text-3xl sm:text-4xl font-bold text-gradient mb-1">{s.value}</p>
                <p className="text-sm text-body">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 sm:px-6 py-16 pb-24">
        <div className="container mx-auto max-w-7xl">

          {/* Filter tabs */}
          <div className="mb-12">

            {/* Mobile: dropdown select */}
            <div className="sm:hidden px-4">
              <div className="relative">
                <select
                  value={filter}
                  onChange={e => setFilter(e.target.value)}
                  className="w-full appearance-none bg-card border border-border text-foreground text-sm font-medium rounded-xl px-4 py-3 pr-10 focus:outline-none focus:border-primary/60 cursor-pointer"
                >
                  {availableFilters.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
                {/* Custom chevron */}
                <div className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-muted-foreground"/>
                  </svg>
                </div>
              </div>
              {/* Active filter badge */}
              {filter !== 'All Projects' && (
                <p className="mt-2 text-xs text-center text-muted-foreground">
                  Filtering by <span className="text-primary font-semibold">{filter}</span>
                  <button onClick={() => setFilter('All Projects')} className="ml-2 text-body hover:text-primary underline">Clear</button>
                </p>
              )}
            </div>

            {/* sm+: pill tabs, wrap naturally */}
            <div className="hidden sm:flex flex-wrap justify-center gap-2">
              {availableFilters.map(cat => (
                <button key={cat} onClick={() => setFilter(cat)}
                  className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 border ${
                    filter === cat
                      ? 'bg-gradient-primary border-primary/50 text-white shadow-lg shadow-primary/20'
                      : 'bg-card border-border text-body hover:border-primary/40 hover:text-foreground'
                  }`}>
                  {cat}
                </button>
              ))}
            </div>

          </div>

          {loading ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1,2,3,4,5,6].map(i => <div key={i} className="h-80 bg-card border border-border rounded-2xl animate-pulse" />)}
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              <AnimatePresence mode="popLayout">
                {filtered.map(project => {
                  const catColor = categoryColors[project.category] || 'text-primary bg-primary/10 border-primary/20';
                  return (
                    <motion.div key={project._id} layout
                      initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }} transition={{ duration: 0.2 }}>
                      <Card className="overflow-hidden group hover:border-primary/40 hover:-translate-y-1.5 transition-all duration-300 flex flex-col h-full p-0">

                        {/* Image */}
                        <div className="relative h-52 overflow-hidden flex-shrink-0 bg-muted">
                          <img src={project.imageLink} alt={project.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />

                          {/* Top badges row */}
                          <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                            <span className={`px-2.5 py-1 text-xs font-semibold rounded-lg border backdrop-blur-sm ${catColor}`}>
                              {project.category}
                            </span>
                            {project.featured && (
                              <span className="flex items-center gap-1 px-2.5 py-1 bg-yellow-400/20 border border-yellow-400/40 text-yellow-300 text-xs font-semibold rounded-lg backdrop-blur-sm">
                                <Star size={10} className="fill-yellow-300" /> Featured
                              </span>
                            )}
                          </div>

                          {/* Result metric pill */}
                          {project.result && (
                            <div className="absolute bottom-4 left-4">
                              <div className="flex items-center gap-1.5 px-3 py-1.5 bg-background/90 backdrop-blur-sm border border-border/60 rounded-xl shadow-lg">
                                <TrendingUp size={11} className="text-success flex-shrink-0" />
                                <span className="text-xs font-bold text-foreground">{project.result}</span>
                              </div>
                            </div>
                          )}

                          {/* Hover overlay */}
                          <div className="absolute inset-0 bg-black/55 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
                            {project.liveLink && project.liveLink !== '#' && (
                              <a href={project.liveLink} target="_blank" rel="noopener noreferrer"
                                onClick={e => e.stopPropagation()}
                                className="flex items-center gap-1.5 px-4 py-2.5 bg-gradient-primary text-white text-xs font-semibold rounded-xl shadow-lg hover:opacity-90 transition-opacity">
                                <ExternalLink size={13} /> Live Demo
                              </a>
                            )}
                            {project.githubLink && (
                              <a href={project.githubLink} target="_blank" rel="noopener noreferrer"
                                onClick={e => e.stopPropagation()}
                                className="flex items-center gap-1.5 px-4 py-2.5 bg-card/90 border border-border/80 text-foreground text-xs font-medium rounded-xl hover:border-primary/40 transition-colors">
                                <Github size={13} /> Code
                              </a>
                            )}
                          </div>
                        </div>

                        {/* Content */}
                        <div className="p-6 flex flex-col flex-1">
                          <div className="flex items-start justify-between gap-2 mb-2">
                            <h3 className="font-bold text-foreground text-base leading-snug">{project.title}</h3>
                            {project.year && (
                              <span className="text-xs text-muted-foreground flex-shrink-0 mt-0.5 px-2 py-0.5 bg-muted rounded-md border border-border">
                                {project.year}
                              </span>
                            )}
                          </div>
                          <p className="text-sm text-body leading-relaxed mb-4 flex-1">{project.description}</p>
                          <div className="flex flex-wrap gap-1.5 mb-5">
                            {project.techStack?.slice(0, 4).map(t => (
                              <span key={t} className="text-xs px-2.5 py-1 bg-muted border border-border rounded-lg text-muted-foreground font-medium">{t}</span>
                            ))}
                          </div>
                          <div className="flex items-center justify-between pt-4 border-t border-border mt-auto">
                            <Link href="#" className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary group-hover:gap-2.5 transition-all duration-200">
                              View Case Study <ArrowRight size={12} />
                            </Link>
                            {project.result && (
                              <span className="text-xs text-success font-bold">{project.result}</span>
                            )}
                          </div>
                        </div>
                      </Card>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>
          )}

          {filtered.length === 0 && !loading && (
            <div className="text-center py-20">
              <p className="text-xl text-muted-foreground">No projects found for this category.</p>
            </div>
          )}
        </div>
      </section>

      <CTASection
        title="Have a Project"
        titleGradient="in Mind?"
        description="We'd love to add your project to this portfolio. Let's build something exceptional together."
        buttonText="Start Your Project"
      />
    </div>
  );
}
