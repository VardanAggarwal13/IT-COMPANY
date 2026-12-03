import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import Subscriber from '@/models/Subscriber';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function POST(request) {
  let email;
  try {
    ({ email } = await request.json());
  } catch {
    return NextResponse.json({ status: 'error', message: 'Invalid request.' }, { status: 400 });
  }

  email = typeof email === 'string' ? email.trim().toLowerCase() : '';
  if (!EMAIL_RE.test(email) || email.length > 254) {
    return NextResponse.json({ status: 'error', message: 'Please enter a valid email address.' }, { status: 400 });
  }

  try {
    await connectDB();
    // Upsert so a repeat sign-up is a silent success and never reveals who is already subscribed.
    await Subscriber.updateOne({ email }, { $setOnInsert: { email } }, { upsert: true });
    return NextResponse.json({ status: 'success', message: 'Thanks for subscribing!' }, { status: 201 });
  } catch (error) {
    console.error('Newsletter signup failed:', error);
    return NextResponse.json({ status: 'error', message: 'Could not subscribe right now. Please try again.' }, { status: 500 });
  }
}
