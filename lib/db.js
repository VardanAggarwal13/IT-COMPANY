import mongoose from 'mongoose';
import { ensureIndexes } from './indexes';

const MONGODB_URI = process.env.DATABASE_URL;
if (!MONGODB_URI) throw new Error('Define DATABASE_URL in .env.local');

let cached = global.mongoose;
if (!cached) cached = global.mongoose = { conn: null, promise: null };

export async function connectDB() {
  if (cached.conn) return cached.conn;

  if (!cached.promise) {
    cached.promise = mongoose.connect(MONGODB_URI, {
      bufferCommands: false,
      maxPoolSize: 10,
      minPoolSize: 2,
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS: 20000,
      connectTimeoutMS: 5000,
      heartbeatFrequencyMS: 10000,
    }).then(async m => {
      // Ensure indexes exist on first connect (non-blocking for subsequent requests)
      ensureIndexes(m).catch(err => console.warn('Index creation warning:', err.message));
      return m;
    });
  }

  try {
    cached.conn = await cached.promise;
  } catch (e) {
    cached.promise = null;
    throw e;
  }

  return cached.conn;
}
