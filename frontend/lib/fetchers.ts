export async function withRetry<T>(fn: () => Promise<T>, tries = 3): Promise<T> {
  try {
    return await fn();
  } catch {
    if (tries <= 1) throw new Error("Maximum retries reached");
    return withRetry(fn, tries - 1);
  }
}
