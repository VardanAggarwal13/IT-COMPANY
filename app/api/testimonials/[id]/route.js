import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { connectDB } from '@/lib/db';
import Testimonial from '@/models/Testimonial';
import { verifyAdminAuth } from '@/lib/auth';

export async function PUT(request, { params }) {
  const auth = verifyAdminAuth(request);
  if (auth.error) return NextResponse.json({ status: 'error', message: auth.error }, { status: auth.status });

  try {
    await connectDB();
    const body = await request.json();
    const item = await Testimonial.findByIdAndUpdate(params.id, body, { new: true, runValidators: true });
    if (!item) return NextResponse.json({ status: 'error', message: 'Not found' }, { status: 404 });
    revalidatePath('/');
    return NextResponse.json({ status: 'success', data: item });
  } catch (error) {
    return NextResponse.json({ status: 'error', message: error.message }, { status: 500 });
  }
}

export async function DELETE(request, { params }) {
  const auth = verifyAdminAuth(request);
  if (auth.error) return NextResponse.json({ status: 'error', message: auth.error }, { status: auth.status });

  try {
    await connectDB();
    const item = await Testimonial.findByIdAndDelete(params.id);
    if (!item) return NextResponse.json({ status: 'error', message: 'Not found' }, { status: 404 });
    revalidatePath('/');
    return NextResponse.json({ status: 'success', message: 'Deleted' });
  } catch (error) {
    return NextResponse.json({ status: 'error', message: error.message }, { status: 500 });
  }
}
