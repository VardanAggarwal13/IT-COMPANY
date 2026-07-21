import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import Admin from '@/models/Admin';
import { generateToken } from '@/lib/auth';

export async function POST(request) {
  try {
    await connectDB();
    const { name, email, password } = await request.json();

    const existing = await Admin.findOne({ email });
    if (existing) {
      return NextResponse.json({ status: 'error', message: 'Admin already exists' }, { status: 400 });
    }

    const admin = await Admin.create({ name, email, password });
    const token = generateToken(admin._id);

    return NextResponse.json({
      status: 'success',
      message: 'Admin registered successfully',
      data: {
        admin: { id: admin._id, name: admin.name, email: admin.email },
        token,
      },
    }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ status: 'error', message: error.message }, { status: 500 });
  }
}
