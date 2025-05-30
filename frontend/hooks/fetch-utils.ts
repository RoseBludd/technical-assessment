interface CacheItem<T> {
  data: T;
  timestamp: number;
}

const cache = new Map<string, CacheItem<any>>();

const CACHE_EXPIRATION = 5 * 60 * 1000;

type FetchWithRetryOptions = {
  maxRetries: number;
  retryDelay: number;
};

/**
 * Fetch data with automatic retries on failure
 * @param fetchFn Function that returns a promise with the data
 * @param cacheKey Optional cache key to store results
 * @param options Retry options
 * @returns Promise with the fetched data
 */
export const fetchWithRetry = async <T>(
  fetchFn: () => Promise<T>,
  cacheKey?: string,
  options: FetchWithRetryOptions = {
    maxRetries: 3,
    retryDelay: 1000,
  }
): Promise<T> => {
  // Check cache first if a key is provided
  if (cacheKey && typeof window !== "undefined") {
    const cached = localStorage.getItem(`cache_${cacheKey}`);
    if (cached) {
      try {
        const { data, timestamp } = JSON.parse(cached);
        // Cache is valid for 5 minutes
        if (Date.now() - timestamp < 5 * 60 * 1000) {
          return data as T;
        }
      } catch (e) {
        // Invalid cache, continue with fetch
        console.warn("Invalid cache data", e);
      }
    }
  }

  let lastError: unknown;
  let retries = 0;

  while (retries <= options.maxRetries) {
    try {
      const data = await fetchFn();

      // Store in cache if a key is provided
      if (cacheKey && typeof window !== "undefined") {
        localStorage.setItem(
          `cache_${cacheKey}`,
          JSON.stringify({
            data,
            timestamp: Date.now(),
          })
        );
      }

      return data;
    } catch (error) {
      lastError = error;
      retries++;

      if (retries <= options.maxRetries) {
        // Wait before retry with exponential backoff
        await new Promise((resolve) =>
          setTimeout(resolve, options.retryDelay * Math.pow(2, retries - 1))
        );
      }
    }
  }

  throw lastError || new Error("Failed to fetch data after retries");
};

/**
 * Clears the entire cache or a specific cache entry
 * @param cacheKey - Optional key to clear specific cache entry
 */
export function clearCache(cacheKey?: string): void {
  if (cacheKey) {
    cache.delete(cacheKey);
  } else {
    cache.clear();
  }
}

/**
 * Gets the current cache size
 * @returns Number of items in cache
 */
export function getCacheSize(): number {
  return cache.size;
}
