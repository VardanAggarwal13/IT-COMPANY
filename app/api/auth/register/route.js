import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import Admin from '@/models/Admin';
import { verifyAdminAuth } from '@/lib/auth';

// Protected: only an existing logged-in admin can register new admins
export async function POST(request) {
  const auth = verifyAdminAuth(request);
  if (auth.error) return NextResponse.json({ status: 'error', message: auth.error }, { status: auth.status });

  try {
    await connectDB();
    const { name, email, password } = await request.json();
    if (!name || !email || !password) return NextResponse.json({ status: 'error', message: 'Name, email and password are required' }, { status: 400 });

    const existing = await Admin.findOne({ email });
    if (existing) return NextResponse.json({ status: 'error', message: 'Admin already exists' }, { status: 400 });

    const admin = await Admin.create({ name, email, password });
    return NextResponse.json({
      status: 'success',
      message: 'Admin registered successfully',
      data: { admin: { id: admin._id, name: admin.name, email: admin.email } },
    }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ status: 'error', message: error.message }, { status: 500 });
  }
}
