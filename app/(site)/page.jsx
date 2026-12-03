import { connectDB } from '@/lib/db';
import Testimonial from '@/models/Testimonial';
import { getAllPosts } from '@/lib/blog';
import CTASection from '@/components/ui/CTASection';
import TestimonialsCarousel from '@/components/ui/TestimonialsCarousel';
import Hero from '@/components/home/Hero';
import TrustedBy from '@/components/home/TrustedBy';
import Solutions from '@/components/home/Solutions';
import FeaturedWork from '@/components/home/FeaturedWork';
import Products from '@/components/home/Products';
import Industries from '@/components/home/Industries';
import WhyUs from '@/components/home/WhyUs';
import Process from '@/components/home/Process';
import Insights from '@/components/home/Insights';

export const revalidate = 3600;

export const metadata = {
  title: { absolute: 'Smartvings | Custom Software, SaaS & Digital Product Engineering' },
  description:
    'Smartvings designs, builds, modernizes and scales web, mobile, cloud and AI-powered digital products for ambitious companies. Talk to our team.',
  alternates: { canonical: '/' },
  openGraph: {
    title: 'Smartvings | Engineering Digital Products That Move Business Forward',
    description: 'Custom software, SaaS platforms, cloud and AI solutions built by senior engineers.',
    url: '/',
  },
};

async function getTestimonials() {
  try {
    await connectDB();
    const list = await Testimonial.find({ featured: true }).sort('order').limit(12).lean();
    return JSON.parse(JSON.stringify(list));
  } catch {
    return [];
  }
}

export default async function Home() {
  const [testimonials, posts] = await Promise.all([getTestimonials(), getAllPosts({ limit: 3 })]);

  return (
    <>
      <Hero />
      <TrustedBy />
      <Solutions />
      <FeaturedWork />
      <Products />
      <Industries />
      <WhyUs />
      <Process />
      <Insights posts={posts} />

      {testimonials.length > 0 && (
        <section aria-labelledby="testimonials-title" className="container py-section">
          <TestimonialsCarousel
            testimonials={testimonials}
            heading={
              <div>
                <p className="eyebrow mb-2">What Our Clients Say</p>
                <h2 id="testimonials-title" className="text-h2">Trusted by Innovative Businesses</h2>
              </div>
            }
          />
        </section>
      )}

      <CTASection
        title="Have a product, platform or"
        titleGradient="transformation challenge?"
        description="Let's discuss how Smartvings can help you turn your ideas into real business impact."
        buttonText="Talk to Our Team"
        secondaryText="View Capabilities"
        secondaryHref="/services"
      />
    </>
  );
}
