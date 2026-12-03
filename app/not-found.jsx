import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { Button } from '@/components/ui/button';

export const metadata = {
  title: 'Page not found',
  robots: { index: false, follow: false },
};

const suggestions = [
  { href: '/services', label: 'Services' },
  { href: '/industries', label: 'Industries' },
  { href: '/products', label: 'Products' },
  { href: '/portfolio', label: 'Our work' },
  { href: '/blog', label: 'Insights' },
];

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Navbar />
      <main id="main" className="hero-bg flex flex-1 items-center">
        <div className="container py-section text-center">
          <p className="eyebrow mb-3">Error 404</p>
          <h1 className="text-display font-bold text-foreground">This page could not be found</h1>
          <p className="mx-auto mt-4 max-w-[34rem] text-lead text-body">
            The page may have moved or never existed. Try one of these instead, or head back home.
          </p>
          <ul className="mt-6 flex flex-wrap justify-center gap-2">
            {suggestions.map((s) => (
              <li key={s.href}>
                <Link href={s.href} className="inline-block rounded-full border bg-card px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-primary hover:text-primary">
                  {s.label}
                </Link>
              </li>
            ))}
          </ul>
          <Button asChild size="lg" className="mt-8">
            <Link href="/">
              Back to homepage <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </main>
      <Footer />
    </div>
  );
}
