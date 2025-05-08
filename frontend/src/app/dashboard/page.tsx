'use client';

import { useState, useEffect, Suspense } from 'react';
import { motion } from 'framer-motion';
import DashboardLayout from '@/components/layout/DashboardLayout';
import MetricsChart from '@/components/charts/MetricsChart';
import StatusCards from '@/components/dashboard/StatusCards';
import DataGrid from '@/components/dashboard/DataGrid';
import Loading from '@/components/ui/Loading';
import ErrorDisplay from '@/components/ui/ErrorDisplay';
import ErrorBoundary from '@/components/ui/ErrorBoundary';
import PerformanceMonitor from '@/components/dashboard/PerformanceMonitor';
import { getMetrics, getStatus } from '@/lib/api';
import { TimeSeriesData, StatusUpdate, TimeRange } from '@/lib/types';

export default function Dashboard() {
  const [metricsData, setMetricsData] = useState<TimeSeriesData[]>([]);
  const [statusData, setStatusData] = useState<StatusUpdate[]>([]);
  const [timeRange, setTimeRange] = useState<TimeRange>('day');
  const [searchTerm, setSearchTerm] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchData() {
      try {
        setIsLoading(true);
        setError(null);
        
        // Fetch metrics data based on selected time range
        const metrics = await getMetrics(timeRange);
        setMetricsData(metrics);
        
        // Fetch status updates
        const status = await getStatus();
        setStatusData(status);
      } catch (err) {
        console.error('Error fetching dashboard data:', err);
        setError('Failed to load dashboard data. Please try again later.');
      } finally {
        setIsLoading(false);
      }
    }

    fetchData();
  }, [timeRange]);

  const handleTimeRangeChange = (range: TimeRange) => {
    setTimeRange(range);
  };

  const handleSearchChange = (term: string) => {
    setSearchTerm(term);
  };

  const handleRetry = () => {
    setError(null);
    // Re-fetch data
    setIsLoading(true);
    Promise.all([getMetrics(timeRange), getStatus()])
      .then(([metrics, status]) => {
        setMetricsData(metrics);
        setStatusData(status);
        setIsLoading(false);
      })
      .catch(err => {
        console.error('Error retrying data fetch:', err);
        setError('Failed to load dashboard data. Please try again later.');
        setIsLoading(false);
      });
  };

  return (
    <DashboardLayout>
      <div className="mb-6">
        <motion.h1 
          className="text-2xl font-bold text-gray-900 dark:text-white"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          Dashboard Overview
        </motion.h1>
        <motion.p 
          className="text-gray-600 dark:text-gray-300 mt-1"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          Monitor your metrics and system status in real-time
        </motion.p>
      </div>

      {error && <ErrorDisplay message={error} onRetry={handleRetry} />}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <ErrorBoundary>
            <Suspense fallback={<Loading />}>
              <MetricsChart 
                data={metricsData} 
                isLoading={isLoading}
                timeRange={timeRange}
                onTimeRangeChange={handleTimeRangeChange}
              />
            </Suspense>
          </ErrorBoundary>
        </div>
        
        <div>
          <ErrorBoundary>
            <Suspense fallback={<Loading />}>
              <StatusCards 
                statuses={statusData} 
                isLoading={isLoading} 
              />
            </Suspense>
          </ErrorBoundary>
        </div>
      </div>

      <div className="mt-6">
        <ErrorBoundary>
          <Suspense fallback={<Loading />}>
            <DataGrid 
              data={metricsData} 
              isLoading={isLoading}
              searchTerm={searchTerm}
              onSearchChange={handleSearchChange}
            />
          </Suspense>
        </ErrorBoundary>
      </div>

      <PerformanceMonitor />
    </DashboardLayout>
  );
}
