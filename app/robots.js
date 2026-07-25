export default function robots() {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/admin/', '/api/'],
      },
    ],
    sitemap: 'https://smartvings.com/sitemap.xml',
    host: 'https://smartvings.com',
  };
}
