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

export interface MetricCardData {
  title: string;
  value: number | string;
  change?: number;
  trend?: "up" | "down" | "stable";
  icon?: React.ReactNode;
}

export interface TableData {
  id: string;
  [key: string]: string | number | boolean;
}
