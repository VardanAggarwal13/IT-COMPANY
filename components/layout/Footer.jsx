import Link from 'next/link';
import Image from 'next/image';
import { Github, Twitter, Linkedin, Mail, ArrowRight } from 'lucide-react';

const footerLinks = {
  Services: [
    { name: 'Web Development',         path: '/services' },
    { name: 'SaaS Development',         path: '/services' },
    { name: 'UI/UX Design',             path: '/services' },
    { name: 'Social Media Marketing',   path: '/services' },
    { name: 'Digital Marketing',        path: '/services' },
    { name: 'Performance Marketing',    path: '/services' },
    { name: 'Video Creation & Editing', path: '/services' },
    { name: 'IT Consulting',            path: '/services' },
  ],
  Company: [
    { name: 'About Us',  path: '/about' },
    { name: 'Portfolio', path: '/portfolio' },
    { name: 'Blog',      path: '/blog' },
    { name: 'Contact',   path: '/contact' },
  ],
};

const socials = [
  { Icon: Github,   href: '#', label: 'GitHub' },
  { Icon: Twitter,  href: '#', label: 'Twitter' },
  { Icon: Linkedin, href: '#', label: 'LinkedIn' },
];

export default function Footer() {
  return (
    <footer className="border-t border-border bg-card/50 backdrop-blur-sm">
      {/* Main footer */}
      <div className="container mx-auto px-4 sm:px-6 max-w-7xl py-12 sm:py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-12">

          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-2 flex flex-col items-center sm:items-start text-center sm:text-left">
            <Link href="/" className="flex items-center gap-3 mb-5 group">
              <div className="h-14 w-14 sm:h-20 sm:w-20 rounded-2xl overflow-hidden flex-shrink-0 bg-white shadow-lg shadow-primary/20 group-hover:shadow-primary/40 transition-all duration-200">
                <Image src="/images/logo.webp" alt="Smartvings" width={80} height={80} className="w-full h-full object-cover" />
              </div>
              <span className="text-2xl font-bold text-foreground">
                Smart<span className="text-gradient">vings</span>
              </span>
            </Link>
            <p className="text-sm text-body leading-relaxed mb-6 max-w-xs">
              Software development, digital marketing and creative services. We build products and grow businesses with code, ads and content.
            </p>
            <a href="mailto:teamsmartvings@gmail.com"
              className="inline-flex items-center gap-2 text-sm text-body hover:text-primary transition-colors mb-6">
              <Mail size={15} className="text-primary" />
              teamsmartvings@gmail.com
            </a>
            <div className="flex gap-3 justify-center sm:justify-start">
              {socials.map(({ Icon, href, label }) => (
                <a key={label} href={href} aria-label={label}
                  className="w-9 h-9 bg-muted border border-border rounded-lg flex items-center justify-center text-body hover:text-primary hover:border-primary/50 hover:bg-primary/5 transition-all duration-200">
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title} className="flex flex-col items-center sm:items-start text-center sm:text-left">
              <h3 className="font-semibold text-foreground mb-5 text-sm uppercase tracking-wider">{title}</h3>
              <ul className="space-y-3">
                {links.map(link => (
                  <li key={link.name}>
                    <Link href={link.path}
                      className="text-sm text-body hover:text-primary transition-colors inline-flex items-center gap-1.5 group">
                      <ArrowRight size={12} className="opacity-0 group-hover:opacity-100 -translate-x-1 group-hover:translate-x-0 transition-all duration-200 hidden sm:block" />
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Get in Touch */}
          <div className="flex flex-col items-center sm:items-start text-center sm:text-left">
            <h3 className="font-semibold text-foreground mb-5 text-sm uppercase tracking-wider">Get in Touch</h3>
            <p className="text-sm text-body leading-relaxed mb-5">
              Have a project in mind? We&apos;d love to hear from you.
            </p>
            <Link href="/contact"
              className="inline-flex items-center gap-2 px-5 py-3 bg-gradient-primary text-white text-sm font-semibold rounded-xl shadow-lg shadow-primary/25 hover:shadow-primary/40 hover:scale-[1.02] transition-all duration-200 mb-4">
              Start a Project <ArrowRight size={15} />
            </Link>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse flex-shrink-0" />
              <span className="text-xs text-muted-foreground">Avg. response within 24 hours</span>
            </div>
          </div>

        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-border">
        <div className="container mx-auto px-4 sm:px-6 max-w-7xl py-5 text-center">
          <p className="text-sm text-muted-foreground">© {new Date().getFullYear()} Smartvings. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
