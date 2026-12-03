'use client';
import { useState, useRef, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ChevronDown, SlidersHorizontal } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import Card from '@/components/ui/card';
import PageHero from '@/components/ui/PageHero';
import CTASection from '@/components/ui/CTASection';

const filters = ['All Services', 'FinTech', 'E-Commerce', 'HealthPace', 'Education', 'Logistics'];

// Data is fetched server-side and passed as a prop — no useEffect, no loading state
export default function PortfolioClient({ initialProjects, featured }) {
  const [filter, setFilter] = useState('All Services');
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  const allCategories = ['All Services', ...new Set(initialProjects.map(p => p.category).filter(Boolean))];
  const categories = filters.filter(f => allCategories.includes(f)).concat(allCategories.filter(c => !filters.includes(c)));
  const filtered = filter === 'All Services' ? initialProjects : initialProjects.filter(p => p.category === filter);

  useEffect(() => {
    const handler = e => { if (dropdownRef.current && !dropdownRef.current.contains(e.target)) setDropdownOpen(false); };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const selectFilter = cat => { setFilter(cat); setDropdownOpen(false); };

  return (
    <div className="min-h-screen">
      <PageHero
        badge="Portfolio"
        align="center"
        title={<>Projects We Have Delivered for Our <span className="text-gradient">Amazing Clients</span></>}
        subtitle="A curated selection of enterprise projects we've delivered. Each represents our commitment to quality and measurable client success."
      />

      {featured}

      <section className="px-4 sm:px-6 pb-10 md:pb-14">
        <div className="container mx-auto max-w-7xl">

          {/* Mobile: dropdown filter */}
          <div className="sm:hidden mb-8 flex justify-center" ref={dropdownRef}>
            <div className="relative w-full max-w-xs">
              <button
                onClick={() => setDropdownOpen(o => !o)}
                className="w-full flex items-center justify-between gap-3 px-4 py-3 bg-card border border-border rounded-xl text-sm font-medium text-foreground hover:border-primary/40 transition-all duration-200"
              >
                <span className="flex items-center gap-2">
                  <SlidersHorizontal size={15} className="text-primary" />
                  {filter}
                </span>
                <ChevronDown size={16} className={`text-muted-foreground transition-transform duration-200 ${dropdownOpen ? 'rotate-180 text-primary' : ''}`} />
              </button>

              {dropdownOpen && (
                <div className="absolute z-50 top-full mt-1.5 w-full bg-card border border-border rounded-xl shadow-2xl shadow-black/30 overflow-hidden">
                  {categories.map(cat => (
                    <button
                      key={cat}
                      onClick={() => selectFilter(cat)}
                      className={`w-full text-left px-4 py-3 text-sm transition-colors ${
                        filter === cat
                          ? 'text-primary font-semibold bg-primary/8'
                          : 'text-foreground hover:bg-muted/60'
                      }`}
                    >
                      {cat}
                      {filter === cat && <span className="float-right text-primary">✓</span>}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Desktop: pill buttons */}
          <div className="hidden sm:flex flex-wrap gap-2 mb-8 justify-center">
            {categories.map(cat => (
              <button key={cat} onClick={() => setFilter(cat)}
                className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 border ${
                  filter === cat
                    ? 'bg-gradient-primary border-primary/50 text-white shadow-lg shadow-primary/20'
                    : 'bg-card border-border text-body hover:border-primary/40 hover:text-foreground'
                }`}>
                {cat}
              </button>
            ))}
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
              {filtered.map(project => (
                <motion.div key={project._id} layout initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} transition={{ duration: 0.2 }}>
                  <Card className="overflow-hidden group hover:border-primary/40 hover:-translate-y-1 transition-all duration-300">
                    <div className="relative aspect-video overflow-hidden bg-muted">
                      <Image
                        src={project.imageLink}
                        alt={project.title}
                        fill
                        sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      {project.category && (
                        <div className="absolute top-4 left-4">
                          <span className="px-3 py-1 bg-background/80 backdrop-blur-sm border border-border text-foreground text-xs font-semibold rounded-lg">{project.category}</span>
                        </div>
                      )}
                    </div>
                    <div className="p-6">
                      <h3 className="font-bold text-foreground mb-2">{project.title}</h3>
                      <p className="text-sm text-body leading-relaxed mb-4">{project.description}</p>
                      <div className="flex flex-wrap gap-1.5 mb-4">
                        {project.techStack?.slice(0, 4).map(t => (
                          <span key={t} className="text-xs px-2.5 py-1 bg-muted border border-border rounded-lg text-muted-foreground">{t}</span>
                        ))}
                      </div>
                      <Link href="#" className="inline-flex min-h-9 items-center gap-1.5 text-xs font-semibold text-primary group-hover:gap-2.5 transition-all duration-200">
                        View Case Study <ArrowRight size={12} />
                      </Link>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-10">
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
