import { Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import LayoutWrapper from '@/components/layout/LayoutWrapper';

const font = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
  weight: ['400', '500', '600', '700', '800'],
  display: 'swap',
});

export const metadata = {
  metadataBase: new URL('https://devsfusion.com'),
  title: {
    default: 'DevsFusion | Enterprise Software Development & IT Consulting',
    template: '%s | DevsFusion',
  },
  description: 'DevsFusion delivers enterprise-grade custom software development, SaaS solutions, cloud architecture, UI/UX design and digital transformation for growing businesses worldwide. 50+ projects, 99% client retention.',
  keywords: [
    'software development company', 'enterprise software development', 'SaaS development',
    'custom web development', 'IT consulting company', 'React development', 'Next.js development',
    'Node.js backend development', 'cloud architecture AWS', 'DevOps services',
    'UI/UX design agency', 'digital transformation', 'software company India',
    'hire software developers', 'MVP development', 'mobile app development company',
    'full stack development', 'software outsourcing India', 'startup technology partner',
  ],
  authors: [{ name: 'DevsFusion', url: 'https://devsfusion.com' }],
  creator: 'DevsFusion',
  publisher: 'DevsFusion',
  robots: {
    index: true, follow: true,
    googleBot: { index: true, follow: true, 'max-video-preview': -1, 'max-image-preview': 'large', 'max-snippet': -1 },
  },
  openGraph: {
    type: 'website', locale: 'en_US', url: 'https://devsfusion.com', siteName: 'DevsFusion',
    title: 'DevsFusion | Enterprise Software Development & IT Consulting',
    description: 'We build scalable digital products and enterprise software that drive real business growth. 50+ projects, 99% client retention.',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'DevsFusion — Enterprise Software Development' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'DevsFusion | Enterprise Software Development',
    description: 'We build scalable digital products that drive business growth.',
    images: ['/og-image.png'],
    creator: '@devsfusion',
  },
  alternates: { canonical: 'https://devsfusion.com' },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={font.variable}>
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'Organization',
          name: 'DevsFusion',
          url: 'https://devsfusion.com',
          logo: 'https://devsfusion.com/logo.png',
          description: 'Enterprise software development and IT consulting company',
          foundingDate: '2016',
          contactPoint: { '@type': 'ContactPoint', email: 'contact.devsfusion@gmail.com', contactType: 'customer service', availableLanguage: ['English'] },
          sameAs: ['https://twitter.com/devsfusion', 'https://linkedin.com/company/devsfusion', 'https://github.com/devsfusion'],
          address: { '@type': 'PostalAddress', addressLocality: 'Delhi', addressCountry: 'IN' },
          aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.9', reviewCount: '47' },
          hasOfferCatalog: {
            '@type': 'OfferCatalog',
            name: 'Software Development Services',
            itemListElement: [
              { '@type': 'Offer', name: 'Custom Software Development' },
              { '@type': 'Offer', name: 'SaaS Development' },
              { '@type': 'Offer', name: 'Cloud & DevOps' },
              { '@type': 'Offer', name: 'UI/UX Design' },
            ],
          },
        })}} />
      </head>
      <body className="font-sans">
        <LayoutWrapper>{children}</LayoutWrapper>
      </body>
    </html>
  );
}
