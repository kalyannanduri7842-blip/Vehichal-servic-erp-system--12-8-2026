import Redis from 'ioredis';
import { env } from './env';

class CacheService {
  private client: Redis | null = null;
  private mem = new Map<string, { val: string; exp: number }>();
  constructor() {
    if (env.redisUrl) {
      try {
        this.client = new Redis(env.redisUrl, { lazyConnect: true, maxRetriesPerRequest: 1, enableOfflineQueue: false });
        this.client.on('error', () => { this.client = null; });
        this.client.connect().catch(() => { this.client = null; });
      } catch { this.client = null; }
    }
  }
  async get<T>(k: string): Promise<T | null> {
    if (this.client && this.client.status === 'ready') {
      const r = await this.client.get(k);
      return r ? (JSON.parse(r) as T) : null;
    }
    const e = this.mem.get(k);
    if (!e || Date.now() > e.exp) { this.mem.delete(k); return null; }
    return JSON.parse(e.val) as T;
  }
  async set(k: string, val: unknown, ttl = 120): Promise<void> {
    const raw = JSON.stringify(val);
    if (this.client && this.client.status === 'ready') { await this.client.set(k, raw, 'EX', ttl); return; }
    this.mem.set(k, { val: raw, exp: Date.now() + ttl * 1000 });
  }
  mode(): 'REDIS' | 'IN_MEMORY_FALLBACK' {
    return this.client && this.client.status === 'ready' ? 'REDIS' : 'IN_MEMORY_FALLBACK';
  }
}
export const cacheService = new CacheService();
