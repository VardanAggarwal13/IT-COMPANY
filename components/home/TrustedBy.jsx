import Image from 'next/image';
import { trustedBy } from '@/lib/site';

// Renders only when real, permissioned client logos are configured in lib/site.js.
export default function TrustedBy() {
  if (!trustedBy.length) return null;
  return (
    <section aria-label="Trusted by" className="container pb-section-sm">
      <p className="mb-6 text-center text-[0.6875rem] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
        Trusted by innovative businesses
      </p>
      <ul className="flex flex-wrap items-center justify-center gap-x-10 gap-y-6 opacity-80">
        {trustedBy.map((c) => (
          <li key={c.name}>
            <Image src={c.logo} alt={c.name} width={120} height={32} className="h-7 w-auto object-contain grayscale" />
          </li>
        ))}
      </ul>
    </section>
  );
}
