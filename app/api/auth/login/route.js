import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import Admin from '@/models/Admin';
import { generateToken } from '@/lib/auth';

export async function POST(request) {
  try {
    await connectDB();
    const { email, password } = await request.json();

    if (!email || !password) {
      return NextResponse.json({ status: 'error', message: 'Email and password required' }, { status: 400 });
    }

    const admin = await Admin.findOne({ email }).select('+password');
    if (!admin || !(await admin.comparePassword(password))) {
      return NextResponse.json({ status: 'error', message: 'Invalid email or password' }, { status: 401 });
    }

    const token = generateToken(admin._id);

    return NextResponse.json({
      status: 'success',
      message: 'Login successful',
      data: {
        admin: { id: admin._id, name: admin.name, email: admin.email },
        token,
      },
    });
  } catch (error) {
    return NextResponse.json({ status: 'error', message: error.message }, { status: 500 });
  }
}
