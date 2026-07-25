import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import Admin from '@/models/Admin';
import { verifyAdminAuth } from '@/lib/auth';

export async function DELETE(request, { params }) {
  const auth = verifyAdminAuth(request);
  if (auth.error) return NextResponse.json({ status: 'error', message: auth.error }, { status: auth.status });

  try {
    await connectDB();
    // Prevent deleting yourself
    if (auth.decoded.id === params.id) {
      return NextResponse.json({ status: 'error', message: 'You cannot delete your own account' }, { status: 400 });
    }
    const admin = await Admin.findByIdAndDelete(params.id);
    if (!admin) return NextResponse.json({ status: 'error', message: 'Admin not found' }, { status: 404 });
    return NextResponse.json({ status: 'success', message: 'Admin removed' });
  } catch (error) {
    return NextResponse.json({ status: 'error', message: error.message }, { status: 500 });
  }
}
