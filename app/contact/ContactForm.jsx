'use client';
import { useState } from 'react';
import { Mail, Phone, MapPin, Twitter, Github, Linkedin, Send, CheckCircle, ChevronDown } from 'lucide-react';
import Card from '@/components/ui/Card';

const faqs = [
  { q: 'How quickly do you respond to enquiries?', a: 'We respond to every enquiry within 24 hours — usually much sooner during business hours (Mon–Fri, 9 AM–7 PM IST).' },
  { q: 'What is your typical project timeline?', a: 'Most projects range from 6–20 weeks depending on scope. After our first call, we provide a detailed project timeline with milestones before you commit to anything.' },
  { q: 'Do you work with early-stage startups?', a: 'Absolutely. We love working with founders who need an MVP built fast and right. We can help you go from idea to a live, scalable product.' },
  { q: 'Do you sign NDAs?', a: 'Yes, always. We send our standard NDA before any technical discussion begins, so your idea is fully protected from day one.' },
  { q: 'How do you handle pricing?', a: 'We offer fixed-price contracts for defined scopes. You know the exact cost before we start. No hourly billing, no surprise invoices.' },
  { q: 'What happens after launch?', a: 'Every project includes 12 months of free support — bug fixes, minor updates, and monitoring. We stay with you well beyond launch day.' },
];

const socials = [
  { Icon: Twitter, href: '#', label: 'Twitter' },
  { Icon: Github, href: '#', label: 'GitHub' },
  { Icon: Linkedin, href: '#', label: 'LinkedIn' },
];

const initialForm = {
  name: '', email: '', message: '', company: '', companyVision: '',
  service: '', budget: '', timeline: '',
};

const inputClass = "w-full px-4 py-3 bg-muted/60 border border-border rounded-xl text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:border-primary/60 focus:bg-muted/80 transition-all duration-200";

export default function ContactForm() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState('idle');
  const [openFaq, setOpenFaq] = useState(null);

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async e => {
    e.preventDefault();
    setStatus('loading');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      setStatus(res.ok ? 'success' : 'error');
      if (res.ok) setForm(initialForm);
    } catch { setStatus('error'); }
  };

  return (
    <div className="min-h-screen pt-24 sm:pt-28 pb-16 sm:pb-24 px-4 sm:px-6">
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary/5 rounded-full blur-[160px] pointer-events-none" />

      <div className="container mx-auto max-w-7xl relative">
        <div className="mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-primary/10 border border-primary/25 rounded-full mb-6">
            <span className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse" />
            <span className="text-xs font-semibold text-primary tracking-widest uppercase">Get In Touch</span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4">
            Let&apos;s Discuss<br />
            <span className="text-gradient">Your Project</span>
          </h1>
          <p className="text-body text-base sm:text-lg max-w-lg">Tell us about your project and we&apos;ll get back to you within 24 hours with a detailed proposal.</p>
        </div>

        <div className="grid lg:grid-cols-[1fr_2fr] gap-10">
          {/* Left — info */}
          <div className="space-y-5">
            {[
              { icon: <Mail size={18} />, label: 'Email Us', value: 'contact.devsfusion@gmail.com', href: 'mailto:contact.devsfusion@gmail.com', color: 'text-primary', bg: 'bg-primary/10', border: 'border-primary/20' },
              { icon: <Phone size={18} />, label: 'Call Us', value: '+91 (183) 523-4987', href: 'tel:+911835234987', color: 'text-cyan', bg: 'bg-cyan/10', border: 'border-cyan/20' },
              { icon: <MapPin size={18} />, label: 'Location', value: 'New York, USA', href: null, color: 'text-purple', bg: 'bg-purple/10', border: 'border-purple/20' },
            ].map(item => (
              <Card key={item.label} className="p-5 hover:border-primary/30 transition-colors group">
                <div className="flex items-center gap-4">
                  <div className={`w-10 h-10 ${item.bg} border ${item.border} rounded-xl flex items-center justify-center flex-shrink-0`}>
                    <span className={item.color}>{item.icon}</span>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-0.5">{item.label}</p>
                    {item.href
                      ? <a href={item.href} className={`text-sm font-semibold ${item.color} hover:underline`}>{item.value}</a>
                      : <p className="text-sm font-semibold text-foreground">{item.value}</p>}
                  </div>
                </div>
              </Card>
            ))}

            <Card className="p-5">
              <p className="text-xs text-muted-foreground uppercase tracking-wider mb-4">Follow Us</p>
              <div className="flex gap-2">
                {socials.map(({ Icon, href, label }) => (
                  <a key={label} href={href} aria-label={label}
                    className="w-10 h-10 bg-muted border border-border rounded-xl flex items-center justify-center text-body hover:text-primary hover:border-primary/40 hover:bg-primary/5 transition-all duration-200">
                    <Icon size={16} />
                  </a>
                ))}
              </div>
            </Card>

            <Card className="p-5 bg-primary/5 border-primary/20">
              <div className="flex items-center gap-2.5 mb-2">
                <div className="w-2 h-2 bg-success rounded-full animate-pulse" />
                <p className="text-xs font-bold text-success uppercase tracking-wider">Available for Projects</p>
              </div>
              <p className="text-sm font-semibold text-foreground">Currently accepting new clients</p>
              <p className="text-xs text-body mt-1">Limited spots for Q3 2025 — apply early.</p>
            </Card>
          </div>

          {/* Right — form */}
          <Card className="p-5 sm:p-8 md:p-10">
            {status === 'success' ? (
              <div className="py-20 text-center">
                <div className="w-20 h-20 bg-success/10 border border-success/25 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle size={36} className="text-success" />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-2">Message Sent!</h3>
                <p className="text-body mb-8">We received your enquiry and will reply within 24 hours.</p>
                <button onClick={() => setStatus('idle')}
                  className="px-6 py-3 bg-gradient-primary text-white text-sm font-semibold rounded-xl hover:opacity-90 transition-opacity">
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="mb-2">
                  <h2 className="text-2xl font-bold text-foreground mb-1">Send Us a Message</h2>
                  <p className="text-sm text-body">Fill in the form and we&apos;ll get back to you shortly.</p>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-1.5">Full Name *</label>
                    <input required name="name" value={form.name} onChange={handleChange} placeholder="Your name" className={inputClass} />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-1.5">Work Email *</label>
                    <input required name="email" type="email" value={form.email} onChange={handleChange} placeholder="you@company.com" className={inputClass} />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-1.5">Company Name</label>
                    <input name="company" value={form.company} onChange={handleChange} placeholder="Company name" className={inputClass} />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-1.5">Company Vision</label>
                    <input name="companyVision" value={form.companyVision} onChange={handleChange} placeholder="Your company vision" className={inputClass} />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-1.5">Select Service</label>
                    <select name="service" value={form.service} onChange={handleChange} className={inputClass}>
                      <option value="">Select a service</option>
                      <option>Custom Software Development</option>
                      <option>SaaS Development</option>
                      <option>Web / Mobile Apps</option>
                      <option>UI/UX Design</option>
                      <option>Cloud &amp; DevOps</option>
                      <option>AI &amp; Automation</option>
                      <option>Social Media Marketing</option>
                      <option>Social Media Management</option>
                      <option>Digital Marketing</option>
                      <option>Performance Marketing (Meta &amp; Google Ads)</option>
                      <option>Video Creation &amp; Editing</option>
                      <option>IT Consulting</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-1.5">Select Budget</label>
                    <select name="budget" value={form.budget} onChange={handleChange} className={inputClass}>
                      <option value="">Select budget range</option>
                      <option>Below $5,000</option>
                      <option>$5,000 – $15,000</option>
                      <option>$15,000 – $50,000</option>
                      <option>$50,000 – $100,000</option>
                      <option>$100,000+</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-1.5">Timeline</label>
                  <select name="timeline" value={form.timeline} onChange={handleChange} className={inputClass}>
                    <option value="">Select timeline</option>
                    <option>ASAP / Urgent</option>
                    <option>1–3 months</option>
                    <option>3–6 months</option>
                    <option>6–12 months</option>
                    <option>Flexible / Not sure yet</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-1.5">Tell us about your project *</label>
                  <textarea required name="message" value={form.message} onChange={handleChange} rows={5}
                    placeholder="Describe your project goals, requirements, and any specific features you need..."
                    className={`${inputClass} resize-none`} />
                </div>

                {status === 'error' && (
                  <p className="text-sm text-red-400 bg-red-400/10 border border-red-400/20 rounded-xl px-4 py-3">
                    Something went wrong. Please try again or email us directly.
                  </p>
                )}

                <button type="submit" disabled={status === 'loading'}
                  className="w-full py-4 bg-gradient-primary text-white font-bold text-sm rounded-xl flex items-center justify-center gap-2.5 shadow-lg shadow-primary/30 hover:shadow-primary/50 hover:scale-[1.01] active:scale-[0.99] transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed disabled:scale-100">
                  {status === 'loading'
                    ? <><span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Sending…</>
                    : <><Send size={17} /> Send Message</>}
                </button>
              </form>
            )}
          </Card>
        </div>

        {/* FAQ section */}
        <div className="mt-20">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-foreground mb-3">Frequently Asked <span className="text-gradient">Questions</span></h2>
            <p className="text-body">Everything you need to know before reaching out.</p>
          </div>
          <div className="max-w-3xl mx-auto space-y-3">
            {faqs.map((faq, i) => (
              <div key={i} className="border border-border rounded-2xl bg-card overflow-hidden transition-all duration-200 hover:border-primary/30">
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between px-6 py-5 text-left"
                >
                  <span className="font-semibold text-foreground text-sm">{faq.q}</span>
                  <ChevronDown
                    size={18}
                    className={`text-muted-foreground flex-shrink-0 ml-4 transition-transform duration-200 ${openFaq === i ? 'rotate-180 text-primary' : ''}`}
                  />
                </button>
                {openFaq === i && (
                  <div className="px-6 pb-5">
                    <p className="text-sm text-body leading-relaxed">{faq.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
