// Performance monitoring utilities

export function measurePerformance(name: string, fn: () => void | Promise<void>) {
  if (typeof window !== "undefined" && "performance" in window) {
    const start = performance.now();
    const result = fn();
    
    if (result instanceof Promise) {
      return result.finally(() => {
        const end = performance.now();
        const duration = end - start;
        console.log(`[Performance] ${name}: ${duration.toFixed(2)}ms`);
        
        // Log to performance API if available
        if ("mark" in performance && "measure" in performance) {
          performance.mark(`${name}-end`);
          performance.measure(name, `${name}-start`, `${name}-end`);
        }
      });
    } else {
      const end = performance.now();
      const duration = end - start;
      console.log(`[Performance] ${name}: ${duration.toFixed(2)}ms`);
      return result;
    }
  }
  
  return fn();
}

export function logError(error: Error, context?: Record<string, any>) {
  console.error("[Error Tracking]", {
    message: error.message,
    stack: error.stack,
    context,
    timestamp: new Date().toISOString(),
  });
  
  // In a real application, you would send this to an error tracking service
  // e.g., Sentry, LogRocket, etc.
}

export function trackMetric(name: string, value: number, tags?: Record<string, string>) {
  console.log("[Metric]", { name, value, tags, timestamp: Date.now() });
  
  // In a real application, you would send this to a metrics service
  // e.g., Datadog, New Relic, etc.
}

// Bundle size optimization helper
export function lazyLoad<T>(
  importFn: () => Promise<{ default: T }>
): () => Promise<T> {
  return async () => {
    const module = await importFn();
    return module.default;
  };
}
