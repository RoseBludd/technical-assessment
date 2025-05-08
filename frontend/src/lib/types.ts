// Types for our dashboard data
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

export type TimeRange = "hour" | "day" | "week";

// Error handling types
export interface ApiError {
  message: string;
  code: string;
  status: number;
}

// Performance monitoring types
export interface PerformanceMetric {
  name: string;
  value: number;
  unit: string;
}

// Component props types
export interface MetricsChartProps {
  data: TimeSeriesData[];
  isLoading?: boolean;
  timeRange: TimeRange;
  onTimeRangeChange: (range: TimeRange) => void;
}

export interface StatusCardProps {
  status: StatusUpdate;
}

export interface StatusCardsProps {
  statuses: StatusUpdate[];
  isLoading?: boolean;
}

export interface DataGridProps {
  data: TimeSeriesData[];
  isLoading?: boolean;
  searchTerm: string;
  onSearchChange: (term: string) => void;
}
