import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import Post from '@/models/Post';
import { verifyAdminAuth } from '@/lib/auth';

// Strip heavy content field from list views — only fetch it on individual post pages
const LIST_PROJECTION = { content: 0 };
const ADMIN_PROJECTION = { content: 0 };

export async function GET(request) {
  try {
    await connectDB();
    const { searchParams } = new URL(request.url);
    const published = searchParams.get('published');
    const category = searchParams.get('category');
    const search = searchParams.get('q');
    const limit = Math.min(parseInt(searchParams.get('limit') || '20'), 50);

    const query = {};
    if (published === 'true') query.published = true;
    if (category) query.category = category;
    if (search) query.$text = { $search: search };

    const projection = verifyAdminAuth(request).decoded ? ADMIN_PROJECTION : LIST_PROJECTION;

    const posts = await Post
      .find(query, projection)
      .sort(search ? { score: { $meta: 'textScore' } } : { createdAt: -1 })
      .limit(limit)
      .lean();

    return NextResponse.json({ status: 'success', count: posts.length, data: posts }, {
      headers: { 'Cache-Control': 'public, s-maxage=30, stale-while-revalidate=120' },
    });
  } catch (error) {
    console.error('[GET /api/blog]', error);
    return NextResponse.json({ status: 'error', message: error.message }, { status: 500 });
  }
}

export async function POST(request) {
  const auth = verifyAdminAuth(request);
  if (auth.error) return NextResponse.json({ status: 'error', message: auth.error }, { status: auth.status });
  try {
    await connectDB();
    const body = await request.json();
    if (!body.slug && body.title) {
      body.slug = body.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    }
    if (typeof body.tags === 'string') body.tags = body.tags.split(',').map(s => s.trim()).filter(Boolean);
    const post = await Post.create(body);
    return NextResponse.json({ status: 'success', data: post }, { status: 201 });
  } catch (error) {
    console.error('[POST /api/blog]', error);
    return NextResponse.json({ status: 'error', message: error.message }, { status: 500 });
  }
}
