import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import Service from '@/models/Service';
import { verifyAdminAuth } from '@/lib/auth';

export async function GET() {
  try {
    await connectDB();
    const services = await Service.find().sort('order -createdAt');
    return NextResponse.json({ status: 'success', count: services.length, data: services });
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
    const service = await Service.create(body);
    return NextResponse.json({ status: 'success', data: service }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ status: 'error', message: error.message }, { status: 500 });
  }
}
