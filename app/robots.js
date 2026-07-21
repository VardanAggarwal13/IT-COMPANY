export default function robots() {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/admin/', '/api/'],
      },
    ],
    sitemap: 'https://devsfusion.com/sitemap.xml',
    host: 'https://devsfusion.com',
  };
}
