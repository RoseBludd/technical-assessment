import { fetchMetrics, fetchStatus, type TimeSeriesData, type StatusUpdate } from '@/api/mock-data';

interface CacheEntry<T> {
  data: T;
  timestamp: number;
}

const CACHE_DURATION = 30000; // 30 seconds
const MAX_RETRIES = 3;
const RETRY_DELAY = 1000; // 1 second

const cache = new Map<string, CacheEntry<unknown>>();

async function retry<T>(
  fn: () => Promise<T>,
  retries = MAX_RETRIES
): Promise<T> {
  try {
    return await fn();
  } catch (error) {
    if (retries === 0) throw error;
    await new Promise((resolve) => setTimeout(resolve, RETRY_DELAY));
    return retry(fn, retries - 1);
  }
}

function getCacheKey(key: string, params?: Record<string, unknown>): string {
  return params ? `${key}:${JSON.stringify(params)}` : key;
}

function getCached<T>(key: string): T | null {
  const entry = cache.get(key) as CacheEntry<T> | undefined;
  if (!entry) return null;
  
  if (Date.now() - entry.timestamp > CACHE_DURATION) {
    cache.delete(key);
    return null;
  }
  
  return entry.data;
}

function setCache<T>(key: string, data: T): void {
  cache.set(key, { data, timestamp: Date.now() });
}

export async function getMetrics(
  timeRange: 'hour' | 'day' | 'week' = 'day'
): Promise<TimeSeriesData[]> {
  const cacheKey = getCacheKey('metrics', { timeRange });
  const cached = getCached<TimeSeriesData[]>(cacheKey);
  
  if (cached) return cached;
  
  const data = await retry(() => fetchMetrics(timeRange));
  setCache(cacheKey, data);
  return data;
}

export async function getStatus(): Promise<StatusUpdate[]> {
  const cacheKey = 'status';
  const cached = getCached<StatusUpdate[]>(cacheKey);
  
  if (cached) return cached;
  
  const data = await retry(() => fetchStatus());
  setCache(cacheKey, data);
  return data;
}

