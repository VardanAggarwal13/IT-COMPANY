/** @type {import('next').NextConfig} */
const nextConfig = {
  // Builds run in an isolated folder when NEXT_DIST_DIR is set, so `next build` never clobbers a running `next dev`.
  distDir: process.env.NEXT_DIST_DIR || '.next',

  images: {
    loader: 'custom',
    loaderFile: './lib/imageLoader.js',
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      { protocol: 'https', hostname: 'images.unsplash.com' },
      { protocol: 'https', hostname: 'res.cloudinary.com' },
      { protocol: 'https', hostname: 'cdn.smartvings.com' },
      { protocol: 'https', hostname: 'illustrations.popsy.co' },
      { protocol: 'https', hostname: 'api.dicebear.com' },
    ],
    // Optimized variants are kept for 30 days (Next's default is 60s, which re-fetches and re-encodes constantly).
    minimumCacheTTL: 60 * 60 * 24 * 30,
    deviceSizes: [320, 420, 640, 768, 1024, 1280, 1536],
    imageSizes: [16, 32, 48, 64, 96, 128, 256],
  },

  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Content-Type-Options',    value: 'nosniff' },
          { key: 'X-Frame-Options',            value: 'DENY' },
          { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
          { key: 'Referrer-Policy',            value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy',         value: 'camera=(), microphone=(), geolocation=()' },
        ],
      },
      {
        // Filenames in /public are not content-hashed, so no `immutable`: a replaced file still reaches
        // returning visitors within a day (stale-while-revalidate) while repeat views stay instant.
        source: '/images/(.*)',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=2592000, stale-while-revalidate=86400' },
        ],
      },
      {
        source: '/(robots.txt|sitemap.xml)',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=3600, stale-while-revalidate=86400' }],
      },
    ];
  },

  async redirects() {
    return [
      // Redirect trailing slashes
      { source: '/home', destination: '/', permanent: true },
    ];
  },

  // Compress output
  compress: true,
  poweredByHeader: false,

  // Strict mode for better error catching in dev
  reactStrictMode: true,

  experimental: {
    // Import only the icons and helpers actually used instead of whole packages.
    optimizePackageImports: ['lucide-react', 'react-icons', 'framer-motion', 'embla-carousel-react'],
  },
};

module.exports = nextConfig;
