export function trackError(error: Error, context?: Record<string, unknown>): void {
  console.error('Error tracked:', {
    message: error.message,
    stack: error.stack,
    context,
    timestamp: new Date().toISOString(),
  });

  // In production, this would send to an error tracking service
  // Example: Sentry.captureException(error, { extra: context });
}

export function trackPerformance(metric: string, value: number): void {
  console.log('Performance metric:', {
    metric,
    value,
    timestamp: new Date().toISOString(),
  });

  // In production, this would send to analytics
  // Example: analytics.track('performance', { metric, value });
}
