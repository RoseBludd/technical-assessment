import { TimeSeriesData, StatusUpdate, TimeRange } from "@/lib/types";

export async function fetchMetrics(
  timeRange: TimeRange = "day"
): Promise<TimeSeriesData[]> {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 500));

  const now = Date.now();
  const data: TimeSeriesData[] = [];

  // Generate mock time series data
  const intervals = timeRange === "hour" ? 60 : timeRange === "day" ? 24 : 7;
  const step =
    timeRange === "hour" ? 60000 : timeRange === "day" ? 3600000 : 86400000;

  for (let i = intervals - 1; i >= 0; i--) {
    data.push({
      timestamp: new Date(now - i * step).toISOString(),
      value: Math.floor(Math.random() * 100) + 50,
    });
  }

  return data;
}

export async function fetchStatus(): Promise<StatusUpdate[]> {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 500));

  const now = Date.now();
  const statuses: StatusUpdate[] = [
    {
      id: "1",
      status: "healthy",
      message: "All systems operational",
      timestamp: new Date(now - 300000).toISOString(), // 5 minutes ago
    },
    {
      id: "2",
      status: "healthy",
      message: "API server responding normally",
      timestamp: new Date(now - 600000).toISOString(), // 10 minutes ago
    },
    {
      id: "3",
      status: "healthy",
      message: "Database queries executing successfully",
      timestamp: new Date(now - 900000).toISOString(), // 15 minutes ago
    },
    {
      id: "4",
      status: "healthy",
      message: "Cache layer functioning optimally",
      timestamp: new Date(now - 1200000).toISOString(), // 20 minutes ago
    },
    {
      id: "5",
      status: "healthy",
      message: "Authentication service running smoothly",
      timestamp: new Date(now - 1500000).toISOString(), // 25 minutes ago
    },
    {
      id: "6",
      status: "warning",
      message: "High CPU utilization detected on server-02",
      timestamp: new Date(now - 450000).toISOString(), // 7.5 minutes ago
    },
    {
      id: "7",
      status: "warning",
      message: "Memory usage above 80% threshold",
      timestamp: new Date(now - 750000).toISOString(), // 12.5 minutes ago
    },
    {
      id: "8",
      status: "warning",
      message: "Response time increased by 200ms",
      timestamp: new Date(now - 1050000).toISOString(), // 17.5 minutes ago
    },
    {
      id: "9",
      status: "warning",
      message: "Disk space usage at 75%",
      timestamp: new Date(now - 1350000).toISOString(), // 22.5 minutes ago
    },
    {
      id: "10",
      status: "warning",
      message: "Unusual spike in error rate detected",
      timestamp: new Date(now - 1650000).toISOString(), // 27.5 minutes ago
    },
    {
      id: "11",
      status: "error",
      message: "Database connection timeout on replica-03",
      timestamp: new Date(now - 600000).toISOString(), // 10 minutes ago
    },
    {
      id: "12",
      status: "error",
      message: "Payment gateway authentication failed",
      timestamp: new Date(now - 1200000).toISOString(), // 20 minutes ago
    },
    {
      id: "13",
      status: "error",
      message: "External API service unavailable",
      timestamp: new Date(now - 1800000).toISOString(), // 30 minutes ago
    },
    {
      id: "14",
      status: "error",
      message: "Failed to process background job queue",
      timestamp: new Date(now - 2400000).toISOString(), // 40 minutes ago
    },
    {
      id: "15",
      status: "error",
      message: "SSL certificate expiration warning",
      timestamp: new Date(now - 3000000).toISOString(), // 50 minutes ago
    },
  ];

  // Sort by timestamp (most recent first)
  const sortedStatuses = statuses.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
  
  // Reassign sequential IDs (1, 2, 3...) after sorting
  return sortedStatuses.map((status, index) => ({
    ...status,
    id: String(index + 1),
  }));
}
