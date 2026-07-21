import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import Contact from '@/models/Contact';
import { verifyAdminAuth } from '@/lib/auth';

export async function PUT(request, { params }) {
  const auth = verifyAdminAuth(request);
  if (auth.error) return NextResponse.json({ status: 'error', message: auth.error }, { status: auth.status });

  try {
    await connectDB();
    const body = await request.json();
    const contact = await Contact.findByIdAndUpdate(params.id, body, { new: true });
    if (!contact) return NextResponse.json({ status: 'error', message: 'Not found' }, { status: 404 });
    return NextResponse.json({ status: 'success', data: contact });
  } catch (error) {
    return NextResponse.json({ status: 'error', message: error.message }, { status: 500 });
  }
}

export async function DELETE(request, { params }) {
  const auth = verifyAdminAuth(request);
  if (auth.error) return NextResponse.json({ status: 'error', message: auth.error }, { status: auth.status });

  try {
    await connectDB();
    await Contact.findByIdAndDelete(params.id);
    return NextResponse.json({ status: 'success', message: 'Deleted' });
  } catch (error) {
    return NextResponse.json({ status: 'error', message: error.message }, { status: 500 });
  }
}
