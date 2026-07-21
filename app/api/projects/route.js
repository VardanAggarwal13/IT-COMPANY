import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import Project from '@/models/Project';
import { verifyAdminAuth } from '@/lib/auth';

// Public: lean projection — never send full document when a subset suffices
const PUBLIC_PROJECTION = { title: 1, description: 1, imageLink: 1, liveLink: 1, githubLink: 1, techStack: 1, category: 1, year: 1, featured: 1, createdAt: 1 };

export async function GET(request) {
  try {
    await connectDB();
    const { searchParams } = new URL(request.url);
    const featured = searchParams.get('featured');
    const category = searchParams.get('category');
    const limit = Math.min(parseInt(searchParams.get('limit') || '50'), 50);

    const query = {};
    if (featured === 'true') query.featured = true;
    if (category && category !== 'All') query.category = category;

    const projects = await Project
      .find(query, PUBLIC_PROJECTION)
      .sort({ createdAt: -1 })
      .limit(limit)
      .lean();           // plain JS objects — faster serialisation

    return NextResponse.json({ status: 'success', count: projects.length, data: projects }, {
      headers: { 'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=300' },
    });
  } catch (error) {
    console.error('[GET /api/projects]', error);
    return NextResponse.json({ status: 'error', message: error.message }, { status: 500 });
  }
}

export async function POST(request) {
  const auth = verifyAdminAuth(request);
  if (auth.error) return NextResponse.json({ status: 'error', message: auth.error }, { status: auth.status });
  try {
    await connectDB();
    const body = await request.json();
    if (typeof body.techStack === 'string') body.techStack = body.techStack.split(',').map(s => s.trim()).filter(Boolean);
    const project = await Project.create(body);
    return NextResponse.json({ status: 'success', data: project }, { status: 201 });
  } catch (error) {
    console.error('[POST /api/projects]', error);
    return NextResponse.json({ status: 'error', message: error.message }, { status: 500 });
  }
}
