"use client";

import { useState, useEffect } from "react";
import { TimeSeriesData, fetchMetrics } from "@/app/api/mock-data";
import { Card } from "@/components/ui/card";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import { useQuery } from "@tanstack/react-query";

const timeRanges = [
  { label: "Hour", value: "hour" },
  { label: "Day", value: "day" },
  { label: "Week", value: "week" },
] as const;

type TimeRange = (typeof timeRanges)[number]["value"];

export function MetricsChart() {
  const [range, setRange] = useState<TimeRange>("day");
  const { data, isLoading, isError, error, refetch } = useQuery<
    TimeSeriesData[],
    Error
  >({
    queryKey: ["metrics", range],
    queryFn: () => fetchMetrics(range),
    retry: 1,
    staleTime: 1000 * 60, // 1 minute
  });

  useEffect(() => {
    if (isError) {
      toast("Failed to load metrics data.");
    }
  }, [isError]);

  return (
    <Card className="w-full p-4 flex flex-col gap-4">
      <div className="flex items-center justify-between mb-2">
        <h2 className="font-semibold text-lg">Metrics</h2>
        <div className="flex gap-2">
          {timeRanges.map((tr) => (
            <button
              key={tr.value}
              className={`px-3 py-1 rounded text-sm font-medium border transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 ${
                range === tr.value
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-muted text-muted-foreground border-border hover:bg-accent"
              }`}
              onClick={() => setRange(tr.value)}
              aria-pressed={range === tr.value}
            >
              {tr.label}
            </button>
          ))}
        </div>
      </div>
      {isLoading ? (
        <div className="flex items-center justify-center h-64">
          <Loader2 className="animate-spin text-muted-foreground" />
        </div>
      ) : isError ? (
        <div className="flex flex-col items-center justify-center h-64">
          <span className="text-red-500 font-semibold">
            {error?.message || "Failed to load metrics data."}
          </span>
          <button
            onClick={() => refetch()}
            className="mt-2 px-3 py-1 rounded bg-primary text-primary-foreground text-sm font-medium border border-primary hover:bg-primary/80 transition-colors"
          >
            Retry
          </button>
        </div>
      ) : (
        <div className="w-full h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={data || []}
              margin={{ top: 16, right: 24, left: 0, bottom: 0 }}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis
                dataKey="timestamp"
                tickFormatter={(v) => {
                  const d = new Date(v);
                  return range === "hour"
                    ? `${d.getHours()}:00`
                    : range === "day"
                    ? `${d.getHours()}:00`
                    : `${d.getMonth() + 1}/${d.getDate()}`;
                }}
                minTickGap={12}
              />
              <YAxis />
              <Tooltip
                labelFormatter={(v) => new Date(v).toLocaleString()}
                formatter={(value: number) => [value, "Value"]}
              />
              <Line
                type="monotone"
                dataKey="value"
                stroke="#2563eb"
                strokeWidth={2}
                dot={false}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}
    </Card>
  );
}
