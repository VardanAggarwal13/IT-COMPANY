'use client';
import { useState, useRef, useEffect } from 'react';
import { Mail, Phone, MapPin, Twitter, Github, Linkedin, Send, CheckCircle, ChevronDown, Plus, Clock } from 'lucide-react';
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
  { Icon: Twitter,  href: '#', label: 'Twitter' },
  { Icon: Github,   href: '#', label: 'GitHub' },
  { Icon: Linkedin, href: '#', label: 'LinkedIn' },
];

const DEFAULT_SERVICES = [
  'Custom Software Development', 'SaaS Development', 'Web / Mobile Apps',
  'UI/UX Design', 'Cloud & DevOps', 'AI & Automation', 'IT Consulting',
  'Social Media Marketing', 'Performance Marketing', 'Video Editing',
];
const DEFAULT_BUDGETS = [
  'Below $5,000', '$5,000 – $15,000', '$15,000 – $50,000',
  '$50,000 – $100,000', '$100,000+',
];
const DEFAULT_TIMELINES = [
  'ASAP / Urgent', '1–3 months', '3–6 months', '6–12 months', 'Flexible / Not sure yet',
];

const initialForm = { name: '', email: '', message: '', company: '', companyVision: '', service: '', budget: '', timeline: '' };
const inputClass = "w-full px-4 py-3 bg-muted/60 border border-border rounded-xl text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:border-primary/60 focus:bg-muted/80 transition-all duration-200";
const labelClass = "block text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-1.5";

/* ── Dynamic select with custom-option support ── */
function DynamicSelect({ name, value, onChange, defaultOptions, placeholder }) {
  const [options, setOptions]       = useState(defaultOptions);
  const [open, setOpen]             = useState(false);
  const [customInput, setCustomInput] = useState('');
  const ref = useRef(null);

  useEffect(() => {
    const handler = e => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const select = opt => {
    onChange({ target: { name, value: opt } });
    setOpen(false);
  };

  const addCustom = () => {
    const val = customInput.trim();
    if (!val) return;
    if (!options.includes(val)) setOptions(o => [...o, val]);
    select(val);
    setCustomInput('');
  };

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen(o => !o)}
        className="w-full px-4 py-3 bg-muted/60 border border-border rounded-xl text-sm text-left flex items-center justify-between hover:border-primary/40 focus:outline-none focus:border-primary/60 transition-all duration-200"
      >
        <span className={value ? 'text-foreground' : 'text-muted-foreground'}>{value || placeholder}</span>
        <ChevronDown size={16} className={`text-muted-foreground flex-shrink-0 transition-transform duration-200 ${open ? 'rotate-180 text-primary' : ''}`} />
      </button>

      {open && (
        <div className="absolute z-50 w-full mt-1.5 bg-card border border-border rounded-xl shadow-2xl shadow-black/30 overflow-hidden">
          <div className="max-h-52 overflow-y-auto">
            {options.map(opt => (
              <button
                key={opt} type="button" onClick={() => select(opt)}
                className={`w-full text-left px-4 py-2.5 text-sm transition-colors ${
                  value === opt
                    ? 'text-primary font-semibold bg-primary/8'
                    : 'text-foreground hover:bg-muted/60'
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
          <div className="border-t border-border p-2 flex gap-2 bg-muted/30">
            <input
              value={customInput}
              onChange={e => setCustomInput(e.target.value)}
              onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); addCustom(); } }}
              placeholder="Add your own option…"
              className="flex-1 px-3 py-2 bg-background border border-border rounded-lg text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/60 transition-all"
            />
            <button
              type="button" onClick={addCustom}
              className="flex items-center gap-1 px-3 py-2 bg-primary text-white text-xs font-semibold rounded-lg hover:opacity-90 active:scale-95 transition-all"
            >
              <Plus size={13} /> Add
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default function ContactForm() {
  const [form, setForm]     = useState(initialForm);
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
    <div className="relative overflow-hidden pt-20 sm:pt-28 pb-12 sm:pb-20 md:pb-24 px-4 sm:px-6">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[min(800px,100vw)] h-[400px] bg-primary/5 rounded-full blur-[160px] pointer-events-none" />

      <div className="container mx-auto max-w-7xl relative">

        {/* Hero heading */}
        <div className="mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-primary/10 border border-primary/25 rounded-full mb-5">
            <span className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse" />
            <span className="text-xs font-semibold text-primary tracking-widest uppercase">Get In Touch</span>
          </div>
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold text-foreground mb-4">
            Let&apos;s Discuss <span className="text-gradient">Your Project</span>
          </h1>
          <p className="text-body text-base sm:text-lg max-w-lg">
            Tell us about your project and we&apos;ll get back to you within 24 hours with a detailed proposal.
          </p>
        </div>

        {/* Main grid */}
        <div className="grid lg:grid-cols-[380px_1fr] gap-8 items-start">

          {/* ── Left panel ── */}
          <div className="lg:sticky lg:top-28 flex flex-col gap-4">

            {/* Contact info card */}
            <Card className="p-6 overflow-hidden relative">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent pointer-events-none" />
              <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-5">Contact Info</h3>
              <div className="space-y-4">
                {[
                  { Icon: Mail,   label: 'Email Us',   value: 'teamsmartvings@gmail.com', href: 'mailto:teamsmartvings@gmail.com', color: 'text-primary',  bg: 'bg-primary/10', border: 'border-primary/20' },
                  { Icon: Phone,  label: 'Call Us',    value: '7009176728',               href: 'tel:+917009176728',             color: 'text-cyan',    bg: 'bg-cyan/10',    border: 'border-cyan/20' },
                  { Icon: MapPin, label: 'Location',   value: 'Delhi, India',             href: null,                           color: 'text-purple',  bg: 'bg-purple/10',  border: 'border-purple/20' },
                ].map(({ Icon, label, value, href, color, bg, border }) => (
                  <div key={label} className="flex items-center gap-4">
                    <div className={`w-10 h-10 ${bg} border ${border} rounded-xl flex items-center justify-center flex-shrink-0`}>
                      <Icon size={17} className={color} />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground mb-0.5">{label}</p>
                      {href
                        ? <a href={href} className={`text-sm font-semibold ${color} hover:underline`}>{value}</a>
                        : <p className="text-sm font-semibold text-foreground">{value}</p>}
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Hours card */}
            <Card className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-green-500/10 border border-green-500/20 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Clock size={17} className="text-green-400" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Working Hours</p>
                  <p className="text-sm font-semibold text-foreground">Mon – Fri, 9 AM – 7 PM IST</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse flex-shrink-0" />
                <span className="text-xs text-green-400 font-semibold">Currently accepting new clients</span>
              </div>
            </Card>

            {/* Social card */}
            <Card className="p-6">
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-4 text-center lg:text-left">Follow Us</p>
              <div className="flex gap-2.5 justify-center lg:justify-start">
                {socials.map(({ Icon, href, label }) => (
                  <a key={label} href={href} aria-label={label}
                    className="w-10 h-10 bg-muted border border-border rounded-xl flex items-center justify-center text-body hover:text-primary hover:border-primary/40 hover:bg-primary/5 transition-all duration-200">
                    <Icon size={16} />
                  </a>
                ))}
              </div>
            </Card>
          </div>

          {/* ── Right: form ── */}
          <Card className="p-6 sm:p-8 md:p-10">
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

                {/* Name + Email */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className={labelClass}>Full Name *</label>
                    <input required name="name" value={form.name} onChange={handleChange} placeholder="Your name" className={inputClass} />
                  </div>
                  <div>
                    <label className={labelClass}>Work Email *</label>
                    <input required name="email" type="email" value={form.email} onChange={handleChange} placeholder="you@company.com" className={inputClass} />
                  </div>
                </div>

                {/* Company + Vision */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className={labelClass}>Company Name</label>
                    <input name="company" value={form.company} onChange={handleChange} placeholder="Company name" className={inputClass} />
                  </div>
                  <div>
                    <label className={labelClass}>Company Vision</label>
                    <input name="companyVision" value={form.companyVision} onChange={handleChange} placeholder="Your company vision" className={inputClass} />
                  </div>
                </div>

                {/* Service + Budget */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className={labelClass}>Select Service</label>
                    <DynamicSelect
                      name="service" value={form.service} onChange={handleChange}
                      defaultOptions={DEFAULT_SERVICES} placeholder="Select a service"
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Select Budget</label>
                    <DynamicSelect
                      name="budget" value={form.budget} onChange={handleChange}
                      defaultOptions={DEFAULT_BUDGETS} placeholder="Select budget range"
                    />
                  </div>
                </div>

                {/* Timeline */}
                <div>
                  <label className={labelClass}>Timeline</label>
                  <DynamicSelect
                    name="timeline" value={form.timeline} onChange={handleChange}
                    defaultOptions={DEFAULT_TIMELINES} placeholder="Select timeline"
                  />
                </div>

                {/* Message */}
                <div>
                  <label className={labelClass}>Tell us about your project *</label>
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

        {/* FAQ */}
        <div className="mt-20">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-foreground mb-3">Frequently Asked <span className="text-gradient">Questions</span></h2>
            <p className="text-body">Everything you need to know before reaching out.</p>
          </div>
          <div className="max-w-3xl mx-auto space-y-3">
            {faqs.map((faq, i) => (
              <div key={i} className="border border-border rounded-2xl bg-card overflow-hidden hover:border-primary/30 transition-colors">
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between px-6 py-5 text-left"
                >
                  <span className="font-semibold text-foreground text-sm">{faq.q}</span>
                  <ChevronDown size={18} className={`text-muted-foreground flex-shrink-0 ml-4 transition-transform duration-200 ${openFaq === i ? 'rotate-180 text-primary' : ''}`} />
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
