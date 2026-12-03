import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

// Public marketing shell. The admin area has its own bare layout, so no client-side pathname check is needed.
export default function SiteLayout({ children }) {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main" className="flex-grow">{children}</main>
      <Footer />
    </div>
  );
}
