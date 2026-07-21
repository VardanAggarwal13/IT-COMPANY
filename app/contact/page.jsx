import ContactForm from './ContactForm';

export const metadata = {
  title: 'Contact Us — Get a Free Project Consultation',
  description: 'Start your software project with DevsFusion. Tell us your idea and receive a detailed proposal within 24 hours. Free consultation, no strings attached.',
  openGraph: {
    title: 'Contact DevsFusion | Free Software Development Consultation',
    description: 'Ready to build something great? Contact our team and get a free proposal within 24 hours.',
  },
  alternates: { canonical: 'https://devsfusion.com/contact' },
};

export default function ContactPage() {
  return <ContactForm />;
}
