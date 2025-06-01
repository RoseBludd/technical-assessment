type FetchFn<T> = () => Promise<T>;

const fetchWithRetry = async <T>(
  fetchFn: FetchFn<T>,
  options?: { retries?: number; retryDelay?: number }
): Promise<T> => {
  const retries = options?.retries ?? 2;
  const retryDelay = options?.retryDelay ?? 500;
  let lastError: unknown;

  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      // If fetchFn uses fetch, it should use { cache: "force-cache" } or { next: { revalidate: ... } }
      return await fetchFn();
    } catch (err) {
      lastError = err;

      if (attempt < retries) {
        await new Promise((res) => setTimeout(res, retryDelay));
      }
    }
  }

  throw lastError;
};

export default fetchWithRetry;
