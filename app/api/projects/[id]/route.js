import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import Project from '@/models/Project';
import { verifyAdminAuth } from '@/lib/auth';

export async function GET(request, { params }) {
  try {
    await connectDB();
    const project = await Project.findById(params.id);
    if (!project) return NextResponse.json({ status: 'error', message: 'Not found' }, { status: 404 });
    return NextResponse.json({ status: 'success', data: project });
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
    const project = await Project.findByIdAndUpdate(params.id, body, { new: true, runValidators: true });
    if (!project) return NextResponse.json({ status: 'error', message: 'Not found' }, { status: 404 });
    return NextResponse.json({ status: 'success', data: project });
  } catch (error) {
    return NextResponse.json({ status: 'error', message: error.message }, { status: 500 });
  }
}

export async function DELETE(request, { params }) {
  const auth = verifyAdminAuth(request);
  if (auth.error) return NextResponse.json({ status: 'error', message: auth.error }, { status: auth.status });

  try {
    await connectDB();
    const project = await Project.findByIdAndDelete(params.id);
    if (!project) return NextResponse.json({ status: 'error', message: 'Not found' }, { status: 404 });
    return NextResponse.json({ status: 'success', message: 'Deleted' });
  } catch (error) {
    return NextResponse.json({ status: 'error', message: error.message }, { status: 500 });
  }
}
