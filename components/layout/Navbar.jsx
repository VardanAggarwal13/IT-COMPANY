'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'Services', path: '/services' },
  { name: 'Portfolio', path: '/portfolio' },
  { name: 'Blog', path: '/blog' },
  { name: 'About', path: '/about' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setIsOpen(false); }, [pathname]);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled
        ? 'bg-background/85 backdrop-blur-2xl border-b border-border/60 shadow-2xl shadow-black/30'
        : 'bg-transparent'
    }`}>
      <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
        <div className="flex items-center justify-between h-[72px]">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="h-11 w-11 rounded-xl overflow-hidden flex-shrink-0 bg-white shadow-lg shadow-primary/30 group-hover:shadow-primary/50 group-hover:scale-105 transition-all duration-200">
              <Image src="/images/logo.webp" alt="Smartvings" width={44} height={44} className="w-full h-full object-cover" priority />
            </div>
            <span className="text-[17px] font-bold tracking-tight text-foreground">
              Smart<span className="text-gradient">vings</span>
            </span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-0.5">
            {navLinks.map(link => (
              <Link key={link.path} href={link.path}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  pathname === link.path
                    ? 'text-foreground bg-primary/12 border border-primary/20'
                    : 'text-body hover:text-foreground hover:bg-white/5'
                }`}>
                {link.name}
              </Link>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-3">
            <Link href="/contact">
              <button className="px-5 py-2.5 bg-gradient-primary text-white text-sm font-semibold rounded-xl shadow-lg shadow-primary/30 hover:shadow-primary/50 hover:scale-[1.03] active:scale-[0.97] transition-all duration-200">
                Let&apos;s Talk
              </button>
            </Link>
          </div>

          {/* Mobile toggle */}
          <button onClick={() => setIsOpen(o => !o)}
            className="md:hidden p-2.5 text-body hover:text-foreground rounded-xl hover:bg-white/5 transition-colors">
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Mobile menu */}
        {isOpen && (
          <div className="md:hidden py-5 border-t border-border/50 bg-background/95 backdrop-blur-2xl -mx-4 px-4 sm:-mx-6 sm:px-6">
            <div className="flex flex-col gap-1 mb-5">
              {navLinks.map(link => (
                <Link key={link.path} href={link.path}
                  className={`px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                    pathname === link.path
                      ? 'text-foreground bg-primary/10 border border-primary/20'
                      : 'text-body hover:text-foreground hover:bg-white/5'
                  }`}>
                  {link.name}
                </Link>
              ))}
            </div>
            <Link href="/contact">
              <button className="w-full py-3 bg-gradient-primary text-white text-sm font-semibold rounded-xl shadow-lg shadow-primary/25">
                Let&apos;s Talk
              </button>
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}
