"use client";

import { useEffect, useState } from "react";
import { getMetrics } from "@/lib/api-client";
import { TimeRange, TimeSeriesData } from "@/lib/types";
import MetricsChart from "@/components/MetricsChart";
import Loading from "@/components/Loading";
import ErrorDisplay from "@/components/ErrorDisplay";

interface MetricsSectionProps {
  timeRange: TimeRange;
}

export default function MetricsSection({ timeRange }: MetricsSectionProps) {
  const [data, setData] = useState<TimeSeriesData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true);
        setError(null);
        const metrics = await getMetrics(timeRange);
        setData(metrics);
      } catch (err) {
        setError(err instanceof Error ? err : new Error("Failed to load metrics"));
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, [timeRange]);

  if (loading) return <Loading />;
  if (error) return <ErrorDisplay error={error} onRetry={() => window.location.reload()} />;

  return <MetricsChart data={data} timeRange={timeRange} />;
}
