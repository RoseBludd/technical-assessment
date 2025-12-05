'use client';

import { useState, useEffect, Suspense, lazy } from 'react';
import { ErrorBoundary } from './ErrorBoundary';
import StatusCards from './StatusCards';
import ThemeToggle from './ThemeToggle';
import Loading from './Loading';
import { getMetrics } from '@/lib/api-client';
import type { TimeSeriesData } from '@/api/mock-data';

const MetricsChart = lazy(() => import('./MetricsChart'));
const DataGrid = lazy(() => import('./DataGrid'));

function DashboardContent() {
  const [timeRange, setTimeRange] = useState<'hour' | 'day' | 'week'>('day');
  const [metricsData, setMetricsData] = useState<TimeSeriesData[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadMetrics = async () => {
      setIsLoading(true);
      try {
        const data = await getMetrics(timeRange);
        setMetricsData(data);
      } catch (error) {
        console.error('Failed to fetch metrics:', error);
      } finally {
        setIsLoading(false);
      }
    };
    loadMetrics();
  }, [timeRange]);

  const handleTimeRangeChange = (range: 'hour' | 'day' | 'week') => {
    setTimeRange(range);
  };

  return (
    <div className="min-h-screen p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <header className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold">Metrics Dashboard</h1>
          <ThemeToggle />
        </header>

        <div className="space-y-6">
          <ErrorBoundary>
            <StatusCards />
          </ErrorBoundary>

          <ErrorBoundary>
            {isLoading ? (
              <Loading />
            ) : (
              <Suspense fallback={<Loading />}>
                <MetricsChart
                  data={metricsData}
                  timeRange={timeRange}
                  onTimeRangeChange={handleTimeRangeChange}
                />
              </Suspense>
            )}
          </ErrorBoundary>

          <ErrorBoundary>
            {isLoading ? (
              <Loading />
            ) : (
              <Suspense fallback={<Loading />}>
                <DataGrid data={metricsData} />
              </Suspense>
            )}
          </ErrorBoundary>
        </div>
      </div>
    </div>
  );
}

export default function Dashboard() {
  return (
    <ErrorBoundary>
      <DashboardContent />
    </ErrorBoundary>
  );
}

