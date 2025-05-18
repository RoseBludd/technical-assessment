export interface TimeSeriesData {
  timestamp: string;
  value: number;
}

export interface StatusUpdate {
  id: string;
  status: "healthy" | "warning" | "error";
  message: string;
  timestamp: string;
}

export async function fetchMetrics(
  timeRange: "hour" | "day" | "week" = "day"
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

export const fetchStatus = (): Promise<StatusUpdate[]> => {
  return new Promise((resolve, reject) => {
    // Simulate network delay and occasional errors
    setTimeout(() => {
      // 10% chance of failure to test error handling
      if (Math.random() < 0.1) {
        reject(new Error("Network error"));
        return;
      }

      resolve([
        {
          id: "server-1",
          status: "healthy",
          message: "API Gateway is operating normally",
          timestamp: new Date().toISOString(),
        },
        {
          id: "server-2",
          status: "warning",
          message: "Database load is higher than normal",
          timestamp: new Date(Date.now() - 300000).toISOString(),
        },
        {
          id: "server-3",
          status: "error",
          message: "Authentication service is down",
          timestamp: new Date(Date.now() - 600000).toISOString(),
        },
      ]);
    }, 800);
  });
};

export interface Metrics {
  cpu: number;
  memory: number;
  network: number;
  disk: number;
}

export const fetchPerformanceMetrics = (): Promise<Metrics> => {
  return new Promise((resolve, reject) => {
    // Simulate network delay and occasional errors
    setTimeout(() => {
      // 10% chance of failure to test error handling
      if (Math.random() < 0.1) {
        reject(new Error("Network error"));
        return;
      }

      resolve({
        cpu: Math.random() * 95 + 5, // 5-100
        memory: Math.random() * 80 + 10, // 10-90
        network: Math.random() * 60 + 5, // 5-65
        disk: Math.random() * 70 + 10, // 10-80
      });
    }, 500);
  });
};

export interface DataItem {
  id: string;
  name: string;
  category: string;
  value: number;
}

export const fetchData = (): Promise<DataItem[]> => {
  return new Promise((resolve, reject) => {
    // Simulate network delay and occasional errors
    setTimeout(() => {
      // 10% chance of failure to test error handling
      if (Math.random() < 0.1) {
        reject(new Error("Network error"));
        return;
      }

      const categories = [
        "Frontend",
        "Backend",
        "Database",
        "Infrastructure",
        "Security",
      ];

      const items: DataItem[] = Array.from({ length: 20 }, (_, i) => ({
        id: `ITEM-${(i + 1).toString().padStart(3, "0")}`,
        name: `Sample Item ${i + 1}`,
        category: categories[Math.floor(Math.random() * categories.length)],
        value: Math.floor(Math.random() * 100),
      }));

      resolve(items);
    }, 800);
  });
};
