import { MongoMemoryServer } from 'mongodb-memory-server';
import mongoose from 'mongoose';
import { env } from './env';

let memServer: MongoMemoryServer | null = null;
let uri = '';

export async function connectDatabase(): Promise<string> {
  if (mongoose.connection.readyState === 1) return uri;
  if (env.mongoUri) {
    try {
      await mongoose.connect(env.mongoUri, { serverSelectionTimeoutMS: 4000 });
      uri = env.mongoUri;
      return uri;
    } catch (err) {
      if (!env.mongoLocalFallback) throw err;
    }
  }
  memServer = await MongoMemoryServer.create({ instance: { dbName: 'autocare_pro' } });
  uri = memServer.getUri();
  await mongoose.connect(uri);
  return uri;
}

export async function disconnectDatabase(): Promise<void> {
  await mongoose.disconnect();
  if (memServer) { await memServer.stop(); memServer = null; }
}

export function getDatabaseMode(): 'EXTERNAL_MONGODB' | 'EMBEDDED_MONGODB_DEV' {
  return env.mongoUri && !memServer ? 'EXTERNAL_MONGODB' : 'EMBEDDED_MONGODB_DEV';
}
