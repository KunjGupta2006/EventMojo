import mongoose from "mongoose";

const MONGODB_URL = process.env.MONGODB_URL!;

if (!MONGODB_URL) {
  throw new Error("Please define MONGODB_URL in .env.local");
}

interface MongooseCache {
  conn: typeof mongoose | null;
  promise: Promise<typeof mongoose> | null;
}

declare global {
  var mongoose: MongooseCache;
}

const cached: MongooseCache = global.mongoose || { conn: null, promise: null };
global.mongoose = cached;

export async function connectDB() {
  //  If we already have an active database connection, return it immediately.
  if (cached.conn) return cached.conn;

  // If there is no connection yet, then we ty to connect
  if (!cached.promise) {
    cached.promise = mongoose.connect(MONGODB_URL, {
      bufferCommands: false, // Tells Mongoose to fail fast if the connection drops, instead of nesting queries in a queue
    });
  }
  //  Wait for the connection promise to resolve, store it in our connection cache, and return it.
  cached.conn = await cached.promise;
  return cached.conn;
}