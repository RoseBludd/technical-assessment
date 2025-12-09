import { TimeSeriesData, StatusUpdate, TimeRange } from "./types";
import { fetchMetrics, fetchStatus } from "@/api/mock-data";

const CACHE_DURATION = 30000; // 30 seconds
const MAX_RETRIES = 3;
const RETRY_DELAY = 1000; // 1 second

interface CacheEntry<T> {
  data: T;
  timestamp: number;
}

const cache = new Map<string, CacheEntry<any>>();

function getCacheKey(endpoint: string, params?: Record<string, any>): string {
  return `${endpoint}:${JSON.stringify(params || {})}`;
}

function isCacheValid(entry: CacheEntry<any>): boolean {
  return Date.now() - entry.timestamp < CACHE_DURATION;
}

async function retry<T>(
  fn: () => Promise<T>,
  retries = MAX_RETRIES,
  delay = RETRY_DELAY
): Promise<T> {
  try {
    return await fn();
  } catch (error) {
    if (retries === 0) {
      throw error;
    }
    await new Promise((resolve) => setTimeout(resolve, delay));
    return retry(fn, retries - 1, delay * 2);
  }
}

export async function getMetrics(timeRange: TimeRange = "day"): Promise<TimeSeriesData[]> {
  const cacheKey = getCacheKey("metrics", { timeRange });
  const cached = cache.get(cacheKey);

  if (cached && isCacheValid(cached)) {
    return cached.data;
  }

  try {
    const data = await retry(() => fetchMetrics(timeRange));
    cache.set(cacheKey, { data, timestamp: Date.now() });
    return data;
  } catch (error) {
    console.error("Error fetching metrics:", error);
    throw new Error("Failed to fetch metrics data");
  }
}

export async function getStatus(): Promise<StatusUpdate[]> {
  const cacheKey = getCacheKey("status");
  const cached = cache.get(cacheKey);

  if (cached && isCacheValid(cached)) {
    return cached.data;
  }

  try {
    const data = await retry(() => fetchStatus());
    cache.set(cacheKey, { data, timestamp: Date.now() });
    return data;
  } catch (error) {
    console.error("Error fetching status:", error);
    throw new Error("Failed to fetch status data");
  }
}

export function clearCache(): void {
  cache.clear();
}
