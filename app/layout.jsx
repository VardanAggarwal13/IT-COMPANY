import { Plus_Jakarta_Sans } from 'next/font/google';
import Script from 'next/script';
import './globals.css';
import LayoutWrapper from '@/components/layout/LayoutWrapper';

const font = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
  weight: ['400', '500', '600', '700', '800'],
  display: 'swap',
});

export const metadata = {
  metadataBase: new URL('https://smartvings.com'),
  title: {
    default: 'Smartvings | Custom Software Development & IT Services Company',
    template: '%s | Smartvings',
  },
  description: 'Smartvings is a leading IT services & software development company. We build custom web apps, SaaS platforms, mobile apps, cloud solutions & digital products. 50+ projects, 99% client retention. Get a free consultation.',
  keywords: [
    // Core IT services
    'IT services company', 'software development company', 'IT solutions', 'technology company',
    'custom software development', 'enterprise software development', 'software development agency',
    // Web & mobile
    'web development company', 'mobile app development company', 'React development company',
    'Next.js development', 'full stack development company', 'web application development',
    // SaaS & cloud
    'SaaS development company', 'cloud computing services', 'cloud solutions provider',
    'DevOps services', 'AWS cloud services', 'cloud architecture',
    // Design & digital
    'UI UX design company', 'digital transformation company', 'digital marketing technology',
    'product design agency', 'digital solutions company',
    // Consulting
    'IT consulting company', 'technology consulting', 'software consulting',
    'startup technology partner', 'MVP development company',
    // AI & automation
    'AI development company', 'automation services', 'AI integration services',
    // Location & vertical
    'software company India', 'IT company Delhi', 'software outsourcing India',
    'FinTech software development', 'HealthTech software', 'e-commerce development',
    // Brand
    'Smartvings', 'smartvings.com',
  ],
  authors: [{ name: 'Smartvings', url: 'https://smartvings.com' }],
  creator: 'Smartvings',
  publisher: 'Smartvings',
  formatDetection: { telephone: false },
  robots: {
    index: true, follow: true,
    googleBot: { index: true, follow: true, 'max-video-preview': -1, 'max-image-preview': 'large', 'max-snippet': -1 },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://smartvings.com',
    siteName: 'Smartvings',
    title: 'Smartvings | Custom Software Development & IT Services Company',
    description: 'Leading IT services company delivering custom software, SaaS platforms, cloud solutions & digital transformation. 50+ projects, 99% client retention.',
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'Smartvings — Custom Software Development & IT Services' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Smartvings | Software Development & IT Services',
    description: 'Custom software, SaaS, cloud & digital solutions. 50+ projects delivered worldwide.',
    images: ['/opengraph-image'],
    creator: '@smartvings',
  },
  alternates: { canonical: 'https://smartvings.com' },
};

export default function RootLayout({ children }) {
  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Smartvings',
    alternateName: 'Smartvings IT Services',
    url: 'https://smartvings.com',
    logo: 'https://smartvings.com/images/logo.webp',
    image: 'https://smartvings.com/og-image.png',
    description: 'Enterprise software development, IT services & digital transformation company delivering custom web apps, SaaS platforms, cloud solutions and AI-powered products worldwide.',
    foundingDate: '2016',
    numberOfEmployees: { '@type': 'QuantitativeValue', value: 12 },
    contactPoint: {
      '@type': 'ContactPoint',
      email: 'contact@smartvings.com',
      contactType: 'customer service',
      availableLanguage: ['English'],
      areaServed: ['US', 'GB', 'IN', 'AU', 'CA'],
    },
    sameAs: [
      'https://twitter.com/smartvings',
      'https://linkedin.com/company/smartvings',
      'https://github.com/smartvings',
    ],
    address: { '@type': 'PostalAddress', addressLocality: 'Delhi', addressCountry: 'IN' },
    aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.9', reviewCount: '47', bestRating: '5' },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'IT Services & Software Development',
      itemListElement: [
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Custom Software Development' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'SaaS Development' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Web & Mobile App Development' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Cloud & DevOps Services' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'UI/UX Design' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'AI & Automation' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'IT Consulting' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Digital Transformation' } },
      ],
    },
  };

  const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Smartvings',
    url: 'https://smartvings.com',
    description: 'Custom software development, IT services & digital solutions for businesses worldwide.',
    potentialAction: {
      '@type': 'SearchAction',
      target: { '@type': 'EntryPoint', urlTemplate: 'https://smartvings.com/blog?q={search_term_string}' },
      'query-input': 'required name=search_term_string',
    },
  };

  return (
    <html lang="en" className={font.variable}>
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }} />
      </head>
      <body className="font-sans">
        <LayoutWrapper>{children}</LayoutWrapper>
      </body>
      {process.env.NEXT_PUBLIC_GA_ID && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_ID}`}
            strategy="afterInteractive"
          />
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
    </html>
  );
}
