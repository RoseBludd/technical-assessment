import { PerformanceMetric } from './types';

// Track initial page load metrics
export function trackPageLoadMetrics(): PerformanceMetric[] {
  const metrics: PerformanceMetric[] = [];
  
  if (typeof window !== 'undefined' && 'performance' in window) {
    const perfEntries = performance.getEntriesByType('navigation');
    
    if (perfEntries.length > 0) {
      const navigationEntry = perfEntries[0] as PerformanceNavigationTiming;
      
      // Time to First Byte (TTFB)
      metrics.push({
        name: 'Time to First Byte',
        value: parseFloat((navigationEntry.responseStart - navigationEntry.requestStart).toFixed(2)),
        unit: 'ms'
      });
      
      // DOM Content Loaded
      metrics.push({
        name: 'DOM Content Loaded',
        value: parseFloat((navigationEntry.domContentLoadedEventEnd - navigationEntry.domContentLoadedEventStart).toFixed(2)),
        unit: 'ms'
      });
      
      // Load Event
      metrics.push({
        name: 'Load Event',
        value: parseFloat((navigationEntry.loadEventEnd - navigationEntry.loadEventStart).toFixed(2)),
        unit: 'ms'
      });
      
      // Total Page Load Time
      metrics.push({
        name: 'Total Page Load Time',
        value: parseFloat((navigationEntry.loadEventEnd - navigationEntry.startTime).toFixed(2)),
        unit: 'ms'
      });
    }
  }
  
  return metrics;
}

// Track component render time
export function trackComponentRenderTime(
  componentName: string, 
  startTime: number
): PerformanceMetric {
  const endTime = performance.now();
  const renderTime = endTime - startTime;
  
  return {
    name: `${componentName} Render Time`,
    value: parseFloat(renderTime.toFixed(2)),
    unit: 'ms'
  };
}

// Log performance metrics to console in development
export function logPerformanceMetrics(metrics: PerformanceMetric[]): void {
  if (process.env.NODE_ENV === 'development') {
    console.group('Performance Metrics');
    metrics.forEach(metric => {
      console.log(`${metric.name}: ${metric.value}${metric.unit}`);
    });
    console.groupEnd();
  }
}
