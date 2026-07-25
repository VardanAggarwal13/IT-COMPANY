import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import TeamMember from '@/models/TeamMember';
import { verifyAdminAuth } from '@/lib/auth';

export async function PUT(request, { params }) {
  const auth = verifyAdminAuth(request);
  if (auth.error) return NextResponse.json({ status: 'error', message: auth.error }, { status: auth.status });
  try {
    await connectDB();
    const body = await request.json();
    const member = await TeamMember.findByIdAndUpdate(params.id, body, { new: true });
    return NextResponse.json({ status: 'success', data: member });
  } catch (error) {
    return NextResponse.json({ status: 'error', message: error.message }, { status: 500 });
  }
}

export async function DELETE(request, { params }) {
  const auth = verifyAdminAuth(request);
  if (auth.error) return NextResponse.json({ status: 'error', message: auth.error }, { status: auth.status });
  try {
    await connectDB();
    await TeamMember.findByIdAndDelete(params.id);
    return NextResponse.json({ status: 'success', message: 'Deleted' });
  } catch (error) {
    return NextResponse.json({ status: 'error', message: error.message }, { status: 500 });
  }
}
