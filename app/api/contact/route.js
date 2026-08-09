import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import Contact from '@/models/Contact';
import { verifyAdminAuth } from '@/lib/auth';
import { sendContactEmail } from '@/lib/mailer';

export async function GET(request) {
  const auth = verifyAdminAuth(request);
  if (auth.error) return NextResponse.json({ status: 'error', message: auth.error }, { status: auth.status });

  try {
    await connectDB();
    const contacts = await Contact.find().sort('-createdAt');
    return NextResponse.json({ status: 'success', count: contacts.length, data: contacts });
  } catch (error) {
    return NextResponse.json({ status: 'error', message: error.message }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    await connectDB();
    const body = await request.json();
    const contact = await Contact.create(body);

    try {
      await sendContactEmail(body);
      await Contact.findByIdAndUpdate(contact._id, { emailSent: true });
    } catch (emailError) {
      console.error('Contact email delivery failed:', emailError);
    }

    return NextResponse.json({
      status: 'success',
      message: 'Message received! We will get back to you within 24 hours.',
      data: contact,
    }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ status: 'error', message: error.message }, { status: 500 });
  }
}
