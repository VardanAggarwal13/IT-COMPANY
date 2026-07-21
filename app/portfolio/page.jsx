import PortfolioClient from './PortfolioClient';

export const metadata = {
  title: 'Portfolio — Software, SaaS, Social Media & Digital Marketing Projects',
  description: 'Explore DevsFusion\'s portfolio: enterprise software, SaaS platforms, web development, social media campaigns, Meta & Google Ads, video production and more. 50+ delivered projects.',
  openGraph: {
    title: 'DevsFusion Portfolio | Software & Digital Marketing Projects',
    description: '50+ delivered projects across FinTech, SaaS, E-Commerce, Social Media, Digital Marketing and Video Production. See our work.',
  },
  alternates: { canonical: 'https://devsfusion.com/portfolio' },
};

export default function PortfolioPage() {
  return <PortfolioClient />;
}
