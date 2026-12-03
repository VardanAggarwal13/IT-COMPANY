import Link from 'next/link';
import { FaLinkedinIn, FaXTwitter, FaGithub, FaInstagram, FaFacebookF, FaYoutube } from 'react-icons/fa6';
import { footerColumns, site } from '@/lib/site';
import Newsletter from './Newsletter';
import Logo from './Logo';

const socialDefs = [
  { key: 'linkedin', label: 'LinkedIn', Icon: FaLinkedinIn },
  { key: 'twitter', label: 'X (Twitter)', Icon: FaXTwitter },
  { key: 'github', label: 'GitHub', Icon: FaGithub },
  { key: 'instagram', label: 'Instagram', Icon: FaInstagram },
  { key: 'facebook', label: 'Facebook', Icon: FaFacebookF },
  { key: 'youtube', label: 'YouTube', Icon: FaYoutube },
];

export default function Footer() {
  const socials = socialDefs.filter((s) => site.social[s.key]);

  return (
    <footer className="border-t bg-card">
      <div className="container py-8 sm:py-12">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <Link href="/" className="inline-flex items-center" aria-label="Smartvings home">
              <Logo className="h-14" />
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-body">
              Building digital products and solutions that create real value for businesses.
            </p>
            {socials.length > 0 && (
              <ul className="mt-5 flex gap-2">
                {socials.map(({ key, label, Icon }) => (
                  <li key={key}>
                    <a
                      href={site.social[key]}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="flex h-9 w-9 items-center justify-center rounded-full border text-body transition-colors hover:border-primary hover:bg-accent hover:text-primary"
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-6">
            {footerColumns.map((col) => (
              <div key={col.title}>
                <h2 className="text-sm font-semibold text-foreground">{col.title}</h2>
                <ul className="mt-3 space-y-0.5">
                  {col.links.map((link) => (
                    <li key={link.name}>
                      <Link href={link.href} className="inline-block py-1.5 text-sm text-body transition-colors hover:text-primary">
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>

          <div className="sm:col-span-2 lg:col-span-3">
            <h2 className="text-sm font-semibold text-foreground">Subscribe to our Newsletter</h2>
            <p className="mb-4 mt-2 text-sm leading-relaxed text-body">
              Get the latest insights, trends and updates in your inbox.
            </p>
            <Newsletter />
          </div>
        </div>
      </div>

      <div className="border-t">
        <div className="container flex flex-col items-center justify-between gap-3 py-5 text-xs text-muted-foreground sm:flex-row">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <ul className="flex items-center gap-2">
            <li><Link href="/privacy-policy" className="inline-block px-2 py-2 hover:text-primary">Privacy Policy</Link></li>
            <li><Link href="/terms-of-service" className="inline-block px-2 py-2 hover:text-primary">Terms of Service</Link></li>
            <li><Link href="/sitemap.xml" className="inline-block px-2 py-2 hover:text-primary">Sitemap</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
