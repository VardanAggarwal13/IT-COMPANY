'use client';
import { useState, useRef, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ExternalLink, Github, ArrowRight, ChevronDown, SlidersHorizontal } from 'lucide-react';
import Link from 'next/link';
import Card from '@/components/ui/Card';
import PageHero from '@/components/ui/PageHero';
import CTASection from '@/components/ui/CTASection';

const filters = ['All Services', 'FinTech', 'E-Commerce', 'HealthPace', 'Education', 'Logistics'];

// Data is fetched server-side and passed as a prop — no useEffect, no loading state
export default function PortfolioClient({ initialProjects }) {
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

      <section className="px-4 sm:px-6 pb-16 md:pb-24">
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
          <div className="hidden sm:flex flex-wrap gap-2 mb-12 justify-center">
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
                      <img src={project.imageLink} alt={project.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                      {/* Hover overlay — desktop only (hidden on touch devices) */}
                      <div className="hidden sm:flex absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 items-end p-5">
                        <div className="flex gap-2">
                          {project.liveLink && (
                            <a href={project.liveLink} target="_blank" rel="noopener noreferrer" onClick={e => e.stopPropagation()}
                              className="flex items-center gap-1.5 px-4 py-2 bg-gradient-primary text-white text-xs font-semibold rounded-lg hover:opacity-90 transition-opacity">
                              <ExternalLink size={13} /> Live Demo
                            </a>
                          )}
                          {project.githubLink && (
                            <a href={project.githubLink} target="_blank" rel="noopener noreferrer" onClick={e => e.stopPropagation()}
                              className="flex items-center gap-1.5 px-4 py-2 bg-card border border-border text-white text-xs font-medium rounded-lg">
                              <Github size={13} /> Code
                            </a>
                          )}
                        </div>
                      </div>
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
                      {/* Mobile-visible action buttons (always shown on touch screens) */}
                      {(project.liveLink || project.githubLink) && (
                        <div className="flex gap-2 mb-4 sm:hidden">
                          {project.liveLink && (
                            <a href={project.liveLink} target="_blank" rel="noopener noreferrer"
                              className="flex items-center gap-1.5 px-3 py-1.5 bg-gradient-primary text-white text-xs font-semibold rounded-lg">
                              <ExternalLink size={12} /> Live Demo
                            </a>
                          )}
                          {project.githubLink && (
                            <a href={project.githubLink} target="_blank" rel="noopener noreferrer"
                              className="flex items-center gap-1.5 px-3 py-1.5 bg-muted border border-border text-foreground text-xs font-medium rounded-lg">
                              <Github size={12} /> Code
                            </a>
                          )}
                        </div>
                      )}
                      <Link href="#" className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary group-hover:gap-2.5 transition-all duration-200">
                        View Case Study <ArrowRight size={12} />
                      </Link>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {filtered.length === 0 && (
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
