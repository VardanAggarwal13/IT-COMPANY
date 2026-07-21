import Link from 'next/link';
import { Github, Twitter, Linkedin, Zap, Mail, ArrowRight } from 'lucide-react';

const footerLinks = {
  Services: [
    { name: 'Web Development', path: '/services' },
    { name: 'SaaS Development', path: '/services' },
    { name: 'UI/UX Design', path: '/services' },
    { name: 'Social Media Marketing', path: '/services' },
    { name: 'Digital Marketing', path: '/services' },
    { name: 'Performance Marketing', path: '/services' },
    { name: 'Video Creation & Editing', path: '/services' },
    { name: 'IT Consulting', path: '/services' },
  ],
  Company: [
    { name: 'About Us', path: '/about' },
    { name: 'Portfolio', path: '/portfolio' },
    { name: 'Blog', path: '/blog' },
    { name: 'Contact', path: '/contact' },
  ],
};

const socials = [
  { Icon: Github, href: '#', label: 'GitHub' },
  { Icon: Twitter, href: '#', label: 'Twitter' },
  { Icon: Linkedin, href: '#', label: 'LinkedIn' },
];

export default function Footer() {
  return (
    <footer className="border-t border-border bg-card/50 backdrop-blur-sm">
      <div className="container mx-auto px-4 sm:px-6 max-w-7xl py-12 sm:py-16">

        {/* Centered layout */}
        <div className="flex flex-col items-center gap-10 text-center lg:grid lg:grid-cols-5 lg:gap-12 lg:text-left lg:items-start">

          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="inline-flex items-center gap-2.5 mb-5">
              <div className="w-9 h-9 bg-gradient-primary rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg shadow-primary/30">
                <Zap size={18} className="text-white" fill="white" />
              </div>
              <span className="text-xl font-bold text-foreground">
                Devs<span className="text-gradient">Fusion</span>
              </span>
            </Link>
            <p className="text-sm text-body leading-relaxed mb-6 max-w-xs mx-auto lg:mx-0">
              Software development, digital marketing and creative services. We build products and grow businesses with code, ads and content.
            </p>
            <div className="flex justify-center lg:justify-start gap-3 mb-6">
              {socials.map(({ Icon, href, label }) => (
                <a key={label} href={href} aria-label={label}
                  className="w-9 h-9 bg-muted border border-border rounded-lg flex items-center justify-center text-body hover:text-primary hover:border-primary/50 hover:bg-primary/5 transition-all duration-200">
                  <Icon size={16} />
                </a>
              ))}
            </div>
            <a href="mailto:contact.devsfusion@gmail.com"
              className="inline-flex items-center gap-2 text-sm text-body hover:text-primary transition-colors break-all">
              <Mail size={15} className="text-primary flex-shrink-0" />
              contact.devsfusion@gmail.com
            </a>
          </div>

          {/* Link columns: 1-col on mobile, 2-col on sm, 3-col on lg */}
          <div className="w-full lg:col-span-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

            {/* Services */}
            <div>
              <h3 className="font-semibold text-foreground mb-4 text-sm uppercase tracking-wider">Services</h3>
              <ul className="space-y-2.5">
                {footerLinks.Services.map(link => (
                  <li key={link.name}>
                    <Link href={link.path}
                      className="text-sm text-body hover:text-primary transition-colors inline-flex items-center gap-1.5 group">
                      <ArrowRight size={12} className="opacity-0 group-hover:opacity-100 -ml-3 group-hover:ml-0 transition-all duration-200 flex-shrink-0" />
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company */}
            <div>
              <h3 className="font-semibold text-foreground mb-4 text-sm uppercase tracking-wider">Company</h3>
              <ul className="space-y-2.5">
                {footerLinks.Company.map(link => (
                  <li key={link.name}>
                    <Link href={link.path}
                      className="text-sm text-body hover:text-primary transition-colors inline-flex items-center gap-1.5 group">
                      <ArrowRight size={12} className="opacity-0 group-hover:opacity-100 -ml-3 group-hover:ml-0 transition-all duration-200 flex-shrink-0" />
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Get in Touch — spans 2 cols on sm, 1 col on lg */}
            <div className="sm:col-span-2 lg:col-span-1">
              <h3 className="font-semibold text-foreground mb-4 text-sm uppercase tracking-wider">Get in Touch</h3>
              <p className="text-sm text-body mb-4 leading-relaxed">Have a project in mind? We'd love to hear from you.</p>
              <Link href="/contact"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-primary text-white text-sm font-semibold rounded-xl shadow-lg shadow-primary/30 hover:shadow-primary/50 hover:scale-[1.03] transition-all duration-200">
                Start a Project <ArrowRight size={14} />
              </Link>
              <p className="mt-4 text-xs text-muted-foreground">
                <span className="inline-block w-2 h-2 bg-success rounded-full mr-1.5 align-middle" />
                Avg. response within 24 hours
              </p>
            </div>

          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-border">
        <div className="container mx-auto px-4 sm:px-6 max-w-7xl py-5 flex flex-col items-center gap-2 text-center sm:flex-row sm:justify-center">
          <p className="text-sm text-muted-foreground">© {new Date().getFullYear()} DevsFusion. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
