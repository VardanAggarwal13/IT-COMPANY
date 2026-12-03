// Global next/image loader (wired up in next.config.js).
//
// A custom loader turns off Next's built-in /_next/image endpoint, so every branch here must return a URL
// the browser can fetch directly.
//  - Cloudinary: requested from Cloudinary's CDN already resized and in AVIF/WebP (f_auto). The first view of
//    an image is then as fast as every later one, with no extra hop through our own server.
//  - Unsplash: resized and format-negotiated by Unsplash's imgix CDN.
//  - Everything else (local /public files, other hosts): served as-is.
const CLOUDINARY = /^(https:\/\/res\.cloudinary\.com\/[^/]+\/image\/upload\/)(.*?)(smartvings\/.+)$/;

export default function imageLoader({ src, width, quality }) {
  const match = CLOUDINARY.exec(src);
  if (match) {
    const [, base, transforms, publicId] = match;
    // Our resize/format step comes last so it always wins over the width baked into the source URL.
    return `${base}${transforms}c_limit,w_${width}/f_auto,q_${quality ? `auto:${quality >= 80 ? 'good' : 'eco'}` : 'auto'}/${publicId}`;
  }
  if (src.startsWith('https://images.unsplash.com/')) {
    const url = new URL(src);
    url.searchParams.set('w', String(width));
    url.searchParams.set('q', String(quality || 75));
    url.searchParams.set('auto', 'format');
    return url.toString();
  }
  return src;
}
