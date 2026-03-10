type CacheEntry<T> = {
  value: T;
  expiry: number; // Timestamp when the cache expires
};

class Cache {
  private cache: Map<string, CacheEntry<unknown>>;

  constructor() {
    this.cache = new Map();
  }

  set<T>(key: string, value: T, ttl: number): void {
    const expiry = Date.now() + ttl * 1000; // TTL in seconds
    this.cache.set(key, { value, expiry });
  }

  get<T>(key: string): T | null {
    const entry = this.cache.get(key) as CacheEntry<T> | undefined;

    if (!entry) {
      return null;
    }

    if (Date.now() > entry.expiry) {
      this.cache.delete(key); // Remove expired entry
      return null;
    }

    return entry.value;
  }

  has(key: string): boolean {
    return this.cache.has(key);
  }

  delete(key: string): void {
    this.cache.delete(key);
  }
}

// Create a single global instance
export const globalCache = new Cache();
