import PageHero from '@/components/ui/PageHero';
import { site } from '@/lib/site';

export const metadata = {
  title: 'Privacy Policy',
  description: 'How Smartvings collects, uses and protects personal information submitted through this website.',
  alternates: { canonical: '/privacy-policy' },
};

export default function PrivacyPolicy() {
  return (
    <>
      <PageHero badge="Legal" title="Privacy Policy" subtitle="Last updated: October 2026" />
      <article className="container prose prose-slate max-w-3xl py-8 sm:py-12">
        <h2>Information we collect</h2>
        <p>
          When you contact us or subscribe to our newsletter we collect the details you submit — such as your name, email
          address, company and message. We also use Google Analytics to understand how visitors use the site.
        </p>
        <h2>How we use it</h2>
        <p>
          We use your information to respond to enquiries, send newsletters you have asked for, and improve our website.
          We do not sell your personal information.
        </p>
        <h2>Your choices</h2>
        <p>
          You can unsubscribe from emails at any time, and you can ask us to access or delete the personal information we
          hold about you by writing to <a href={`mailto:${site.email}`}>{site.email}</a>.
        </p>
        <h2>Contact</h2>
        <p>Questions about this policy? Email <a href={`mailto:${site.email}`}>{site.email}</a>.</p>
      </article>
    </>
  );
}
