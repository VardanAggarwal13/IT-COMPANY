/**
 * Creates all MongoDB indexes on first DB connection.
 * Called once from lib/db.js after the connection is established.
 */
export async function ensureIndexes(mongoose) {
  const { connection } = mongoose;
  if (!connection.db) return;

  // ── Posts ──────────────────────────────────────────────────────────────
  await connection.db.collection('posts').createIndexes([
    { key: { slug: 1 },                unique: true,  name: 'slug_unique' },
    { key: { published: 1, createdAt: -1 }, name: 'published_date' },
    { key: { category: 1, published: 1 },   name: 'category_published' },
    { key: { tags: 1 },                     name: 'tags' },
    // Full-text search on title + excerpt
    { key: { title: 'text', excerpt: 'text', content: 'text' }, name: 'full_text',
      weights: { title: 10, excerpt: 5, content: 1 } },
  ]);

  // ── Projects ───────────────────────────────────────────────────────────
  await connection.db.collection('projects').createIndexes([
    { key: { category: 1, createdAt: -1 }, name: 'category_date' },
    { key: { featured: 1 },               name: 'featured' },
    { key: { techStack: 1 },              name: 'tech_stack' },
  ]);

  // ── Testimonials ───────────────────────────────────────────────────────
  await connection.db.collection('testimonials').createIndexes([
    { key: { featured: 1, order: 1 }, name: 'featured_order' },
    { key: { rating: -1 },            name: 'rating' },
  ]);

  // ── Services ───────────────────────────────────────────────────────────
  await connection.db.collection('services').createIndexes([
    { key: { featured: 1, order: 1 }, name: 'featured_order' },
    { key: { title: 'text', description: 'text' }, name: 'service_text' },
  ]);

  // ── Contacts ──────────────────────────────────────────────────────────
  await connection.db.collection('contacts').createIndexes([
    { key: { status: 1, createdAt: -1 }, name: 'status_date' },
    { key: { email: 1 },                  name: 'email' },
    { key: { createdAt: -1 },             name: 'date_desc' },
  ]);

  // ── Admins ────────────────────────────────────────────────────────────
  await connection.db.collection('admins').createIndexes([
    { key: { email: 1 }, unique: true, name: 'email_unique' },
  ]);
}
