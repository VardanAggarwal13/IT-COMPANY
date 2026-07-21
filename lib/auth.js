import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET;

export function generateToken(id) {
  return jwt.sign({ id }, JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
  });
}

export function verifyToken(token) {
  return jwt.verify(token, JWT_SECRET);
}

export function getTokenFromRequest(request) {
  const auth = request.headers.get('authorization');
  if (auth?.startsWith('Bearer ')) return auth.substring(7);
  return null;
}

export function verifyAdminAuth(request) {
  const token = getTokenFromRequest(request);
  if (!token) return { error: 'Unauthorized', status: 401 };
  try {
    const decoded = verifyToken(token);
    return { decoded };
  } catch {
    return { error: 'Invalid or expired token', status: 401 };
  }
}
