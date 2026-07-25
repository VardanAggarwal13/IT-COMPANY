import ContactForm from './ContactForm';

export const metadata = {
  title: 'Contact Us | Free IT & Software Development Consultation',
  description: 'Get in touch with Smartvings for a free IT consultation. Tell us your project idea and receive a detailed proposal within 24 hours. Custom software, SaaS, cloud & more. No commitment.',
  openGraph: {
    title: 'Contact Smartvings | Free IT & Software Development Consultation',
    description: 'Ready to build your software or IT product? Contact Smartvings and get a free proposal within 24 hours.',
    url: 'https://smartvings.com/contact',
  },
  alternates: { canonical: 'https://smartvings.com/contact' },
};

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'How quickly do you respond to enquiries?',
      acceptedAnswer: { '@type': 'Answer', text: 'We respond to every enquiry within 24 hours — usually much sooner during business hours (Mon–Fri, 9 AM–7 PM IST).' },
    },
    {
      '@type': 'Question',
      name: 'What is your typical project timeline?',
      acceptedAnswer: { '@type': 'Answer', text: 'Most projects range from 6–20 weeks depending on scope. After our first call, we provide a detailed project timeline with milestones before you commit to anything.' },
    },
    {
      '@type': 'Question',
      name: 'Do you work with early-stage startups?',
      acceptedAnswer: { '@type': 'Answer', text: 'Absolutely. We love working with founders who need an MVP built fast and right. We can help you go from idea to a live, scalable product.' },
    },
    {
      '@type': 'Question',
      name: 'Do you sign NDAs?',
      acceptedAnswer: { '@type': 'Answer', text: 'Yes, always. We send our standard NDA before any technical discussion begins, so your idea is fully protected from day one.' },
    },
    {
      '@type': 'Question',
      name: 'How do you handle pricing?',
      acceptedAnswer: { '@type': 'Answer', text: 'We offer fixed-price contracts for defined scopes. You know the exact cost before we start. No hourly billing, no surprise invoices.' },
    },
    {
      '@type': 'Question',
      name: 'What happens after launch?',
      acceptedAnswer: { '@type': 'Answer', text: 'Every project includes 12 months of free support — bug fixes, minor updates, and monitoring. We stay with you well beyond launch day.' },
    },
  ],
};

export default function ContactPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <ContactForm />
    </>
  );
}
