"use client";

import { useEffect, useState } from "react";
import { fetchMetrics } from "api/mock-data";
import TimeRangeSelector from "./TimeRangeSelector";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function MetricsChart({
  range,
  setRange,
}: {
  range: "hour" | "day" | "week";
  setRange: (value: any) => void;
}) {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const loadData = async () => {
    setLoading(true);
    const result = await fetchMetrics(range);
    setData(result);
    setLoading(false);
  };

  useEffect(() => {
    loadData();
  }, [range]);

  return (
    <div className="p-4 border rounded bg-white dark:bg-gray-800">
      <div className="flex justify-between mb-4">
        <h2 className="text-xl font-semibold">Metrics</h2>
        <TimeRangeSelector range={range} setRange={setRange} />
      </div>

      {loading ? (
        <p>Loading chart...</p>
      ) : (
        <div style={{ width: "100%", height: 300 }}>
          <ResponsiveContainer>
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis
                dataKey="timestamp"
                tickFormatter={(tick) => {
                  const date = new Date(tick);
                  if (range === "hour") return date.getMinutes() + "m";
                  if (range === "day") return date.getHours() + "h";
                  return date.toLocaleDateString();
                }}
              />
              <YAxis />
              <Tooltip
                labelFormatter={(label) =>
                  new Date(label).toLocaleString()
                }
              />
              <Line
                type="monotone"
                dataKey="value"
                stroke="#3b82f6"
                strokeWidth={2}
                dot={{ r: 2 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}