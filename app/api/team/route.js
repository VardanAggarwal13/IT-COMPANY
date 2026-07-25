import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import TeamMember from '@/models/TeamMember';
import { verifyAdminAuth } from '@/lib/auth';

export async function GET() {
  try {
    await connectDB();
    const team = await TeamMember.find({ active: true }).sort('order').lean();
    return NextResponse.json({ status: 'success', data: team });
  } catch (error) {
    return NextResponse.json({ status: 'error', message: error.message }, { status: 500 });
  }
}

export async function POST(request) {
  const auth = verifyAdminAuth(request);
  if (auth.error) return NextResponse.json({ status: 'error', message: auth.error }, { status: auth.status });
  try {
    await connectDB();
    const body = await request.json();
    const member = await TeamMember.create(body);
    return NextResponse.json({ status: 'success', data: member }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ status: 'error', message: error.message }, { status: 500 });
  }
}
