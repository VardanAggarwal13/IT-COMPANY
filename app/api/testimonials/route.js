import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { connectDB } from '@/lib/db';
import Testimonial from '@/models/Testimonial';
import { verifyAdminAuth } from '@/lib/auth';

export async function GET(request) {
  try {
    await connectDB();
    const { searchParams } = new URL(request.url);
    const featured = searchParams.get('featured');

    let query = {};
    if (featured === 'true') query.featured = true;

    const testimonials = await Testimonial.find(query).sort('order -createdAt');
    return NextResponse.json({ status: 'success', count: testimonials.length, data: testimonials });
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
    const testimonial = await Testimonial.create(body);
    revalidatePath('/');
    return NextResponse.json({ status: 'success', data: testimonial }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ status: 'error', message: error.message }, { status: 500 });
  }
}
