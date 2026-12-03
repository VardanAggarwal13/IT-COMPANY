import { Inter } from 'next/font/google';
import Script from 'next/script';
import './globals.css';
import { SITE_URL, site, logo } from '@/lib/site';

const font = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#FAFBFF',
};

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Smartvings | Custom Software, SaaS & Digital Product Engineering',
    template: '%s | Smartvings',
  },
  description:
    'Smartvings designs, builds, modernizes and scales web, mobile, cloud and AI-powered digital products for ambitious companies.',
  applicationName: site.name,
  icons: { icon: logo.mark, apple: logo.mark },
  authors: [{ name: site.name, url: SITE_URL }],
  creator: site.name,
  publisher: site.name,
  formatDetection: { telephone: false },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-video-preview': -1, 'max-image-preview': 'large', 'max-snippet': -1 },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: site.name,
    title: 'Smartvings | Engineering Digital Products That Move Business Forward',
    description: 'Custom software, SaaS platforms, cloud and AI solutions built by senior engineers.',
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'Smartvings — Digital Product Engineering' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Smartvings | Digital Product Engineering',
    description: 'Custom software, SaaS, cloud and AI solutions.',
    images: ['/opengraph-image'],
    creator: '@smartvings',
  },
};

const sameAs = Object.values(site.social).filter(Boolean);

// Sitewide entity data. Page-specific schema (Article, FAQ, etc.) lives on its own page.
const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': `${SITE_URL}/#organization`,
  name: site.name,
  url: SITE_URL,
  logo: logo.mark,
  foundingDate: String(site.foundingYear),
  description:
    'Software development and IT services company building custom web apps, SaaS platforms, cloud solutions and AI-powered products.',
  email: site.email,
  address: { '@type': 'PostalAddress', addressLocality: site.city, addressCountry: site.country },
  contactPoint: { '@type': 'ContactPoint', email: site.email, contactType: 'sales', availableLanguage: ['English'] },
  sameAs,
};

const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  name: site.name,
  url: SITE_URL,
  publisher: { '@id': `${SITE_URL}/#organization` },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={font.variable}>
      <head>
        {/* Open the image CDN connection while the HTML is still parsing. */}
        <link rel="preconnect" href="https://res.cloudinary.com" crossOrigin="" />
      </head>
      <body className="font-sans">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }} />
        {children}
        {process.env.NEXT_PUBLIC_GA_ID && (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_ID}`} strategy="afterInteractive" />
            <Script id="google-analytics" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${process.env.NEXT_PUBLIC_GA_ID}');
              `}
            </Script>
          </>
        )}
      </body>
    </html>
  );
}
