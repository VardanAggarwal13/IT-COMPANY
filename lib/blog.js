import { connectDB } from './db';
import Post from '@/models/Post';
import { staticPosts } from './content/posts';

// Published posts from the database merged with the articles shipped in lib/content/posts.js.
// Database posts win on slug conflicts. Newest first.
export async function getAllPosts({ limit } = {}) {
  let dbPosts = [];
  try {
    await connectDB();
    dbPosts = JSON.parse(JSON.stringify(await Post.find({ published: true }).sort('-createdAt').lean()));
  } catch {
    dbPosts = [];
  }
  const slugs = new Set(dbPosts.map((p) => p.slug));
  const merged = [...dbPosts, ...staticPosts.filter((p) => !slugs.has(p.slug))].sort(
    (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
  );
  return limit ? merged.slice(0, limit) : merged;
}

export async function getPostBySlug(slug) {
  try {
    await connectDB();
    const post = await Post.findOne({ slug, published: true }).lean();
    if (post) return JSON.parse(JSON.stringify(post));
  } catch {
    // fall through to static posts
  }
  return staticPosts.find((p) => p.slug === slug) || null;
}
