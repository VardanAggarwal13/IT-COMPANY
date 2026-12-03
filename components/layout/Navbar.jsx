'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Menu, ArrowRight } from 'lucide-react';
import { navigation } from '@/lib/site';
import Logo from './Logo';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from '@/components/ui/navigation-menu';
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

function BrandLink() {
  return (
    <Link href="/" className="flex items-center" aria-label="Smartvings home">
      <Logo priority className="h-11" />
    </Link>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  // Dropdown links only mount when a menu opens, so Next never prefetches them on its own. Warm every
  // navbar destination once the browser is idle so each click is an instant client-side transition.
  useEffect(() => {
    const routes = new Set();
    navigation.forEach((e) => (e.items ? e.items : [e]).forEach((i) => routes.add(i.href.split('#')[0])));
    routes.add('/contact');
    const warm = () => routes.forEach((href) => router.prefetch(href));
    if ('requestIdleCallback' in window) {
      const id = window.requestIdleCallback(warm, { timeout: 3000 });
      return () => window.cancelIdleCallback(id);
    }
    const id = setTimeout(warm, 1500);
    return () => clearTimeout(id);
  }, [router]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setOpen(false); }, [pathname]);

  return (
    <header
      className={cn(
        'sticky top-0 z-50 w-full border-b transition-all duration-200',
        scrolled ? 'border-border bg-background/90 shadow-sm backdrop-blur-xl' : 'border-transparent bg-background/70 backdrop-blur-md'
      )}
    >
      <div className="container flex h-16 items-center justify-between gap-6">
        <BrandLink />

        {/* Desktop */}
        <NavigationMenu className="hidden lg:flex">
          <NavigationMenuList>
            {navigation.map((entry) =>
              entry.items ? (
                <NavigationMenuItem key={entry.label}>
                  <NavigationMenuTrigger>{entry.label}</NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <ul className="grid w-[26.25rem] gap-1 p-3 md:grid-cols-1">
                      {entry.items.map((item) => (
                        <li key={item.title}>
                          <NavigationMenuLink asChild>
                            <Link
                              href={item.href}
                              className="block rounded-lg p-3 transition-colors hover:bg-accent focus:bg-accent"
                            >
                              <div className="text-sm font-semibold text-foreground">{item.title}</div>
                              {item.desc && <p className="mt-0.5 text-xs leading-snug text-body">{item.desc}</p>}
                            </Link>
                          </NavigationMenuLink>
                        </li>
                      ))}
                    </ul>
                  </NavigationMenuContent>
                </NavigationMenuItem>
              ) : (
                <NavigationMenuItem key={entry.label}>
                  <NavigationMenuLink asChild active={pathname === entry.href}>
                    <Link href={entry.href} className={navigationMenuTriggerStyle()}>
                      {entry.label}
                    </Link>
                  </NavigationMenuLink>
                </NavigationMenuItem>
              )
            )}
          </NavigationMenuList>
        </NavigationMenu>

        <div className="hidden items-center gap-3 lg:flex">
          <Button asChild size="sm">
            <Link href="/contact">
              Talk to Us <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>

        {/* Mobile */}
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="lg:hidden" aria-label="Open menu">
              <Menu className="h-5 w-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="overflow-y-auto">
            <SheetTitle className="sr-only">Menu</SheetTitle>
            <SheetDescription className="sr-only">Site navigation</SheetDescription>
            <div className="mb-6 mt-1"><BrandLink /></div>
            <Accordion type="single" collapsible className="w-full">
              {navigation.map((entry) =>
                entry.items ? (
                  <AccordionItem key={entry.label} value={entry.label}>
                    <AccordionTrigger>{entry.label}</AccordionTrigger>
                    <AccordionContent>
                      <ul className="space-y-1">
                        {entry.items.map((item) => (
                          <li key={item.title}>
                            <SheetClose asChild>
                              <Link href={item.href} className="block rounded-md px-3 py-2 text-sm text-body hover:bg-accent hover:text-foreground">
                                {item.title}
                              </Link>
                            </SheetClose>
                          </li>
                        ))}
                      </ul>
                    </AccordionContent>
                  </AccordionItem>
                ) : (
                  <div key={entry.label} className="border-b">
                    <SheetClose asChild>
                      <Link href={entry.href} className="block py-4 text-sm font-semibold text-foreground hover:text-primary">
                        {entry.label}
                      </Link>
                    </SheetClose>
                  </div>
                )
              )}
            </Accordion>
            <SheetClose asChild>
              <Button asChild className="mt-6 w-full">
                <Link href="/contact">
                  Talk to Us <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </SheetClose>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
