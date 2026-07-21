import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import Post from '@/models/Post';
import { verifyAdminAuth } from '@/lib/auth';

export async function GET(request, { params }) {
  try {
    await connectDB();
    const post = await Post.findOne({ $or: [{ _id: params.id }, { slug: params.id }] });
    if (!post) return NextResponse.json({ status: 'error', message: 'Not found' }, { status: 404 });
    return NextResponse.json({ status: 'success', data: post });
  } catch (error) {
    return NextResponse.json({ status: 'error', message: error.message }, { status: 500 });
  }
}

export async function PUT(request, { params }) {
  const auth = verifyAdminAuth(request);
  if (auth.error) return NextResponse.json({ status: 'error', message: auth.error }, { status: auth.status });

  try {
    await connectDB();
    const body = await request.json();
    const post = await Post.findByIdAndUpdate(params.id, body, { new: true, runValidators: true });
    if (!post) return NextResponse.json({ status: 'error', message: 'Not found' }, { status: 404 });
    return NextResponse.json({ status: 'success', data: post });
  } catch (error) {
    return NextResponse.json({ status: 'error', message: error.message }, { status: 500 });
  }
}

export async function DELETE(request, { params }) {
  const auth = verifyAdminAuth(request);
  if (auth.error) return NextResponse.json({ status: 'error', message: auth.error }, { status: auth.status });

  try {
    await connectDB();
    await Post.findByIdAndDelete(params.id);
    return NextResponse.json({ status: 'success', message: 'Deleted' });
  } catch (error) {
    return NextResponse.json({ status: 'error', message: error.message }, { status: 500 });
  }
}
