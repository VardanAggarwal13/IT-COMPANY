import Image from 'next/image';
import { logo, site } from '@/lib/site';
import { cn } from '@/lib/utils';

// Brand lockup (mark + wordmark), served from Cloudinary as trimmed WebP.
// mix-blend-multiply lets the logo's white background disappear on the off-white page.
export default function Logo({ className, priority = false }) {
  return (
    <Image
      src={logo.src}
      alt={site.name}
      width={logo.width}
      height={logo.height}
      priority={priority}
      sizes="160px"
      className={cn('h-11 w-auto mix-blend-multiply', className)}
    />
  );
}
