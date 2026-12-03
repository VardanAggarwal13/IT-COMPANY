import PageHero from '@/components/ui/PageHero';
import { site } from '@/lib/site';

export const metadata = {
  title: 'Terms of Service',
  description: 'The terms that apply to your use of the Smartvings website.',
  alternates: { canonical: '/terms-of-service' },
};

export default function TermsOfService() {
  return (
    <>
      <PageHero badge="Legal" title="Terms of Service" subtitle="Last updated: October 2026" />
      <article className="container prose prose-slate max-w-3xl py-8 sm:py-12">
        <h2>Use of this website</h2>
        <p>
          The content on this website is provided for general information. By using it you agree not to misuse the site
          or attempt to disrupt its operation.
        </p>
        <h2>Project engagements</h2>
        <p>
          Services we provide to clients are governed by a separate written agreement that sets out scope, pricing,
          timelines, confidentiality and intellectual property.
        </p>
        <h2>Liability</h2>
        <p>
          We take care to keep the information on this site accurate but provide it without warranty. To the extent
          permitted by law, Smartvings is not liable for losses arising from reliance on it.
        </p>
        <h2>Contact</h2>
        <p>Questions about these terms? Email <a href={`mailto:${site.email}`}>{site.email}</a>.</p>
      </article>
    </>
  );
}
