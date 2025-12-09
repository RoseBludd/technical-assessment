"use client";

import { useMemo } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { TimeSeriesData, TimeRange } from "@/lib/types";
import { formatDate } from "@/lib/utils";

interface MetricsChartProps {
  data: TimeSeriesData[];
  timeRange: TimeRange;
  title?: string;
}

export default function MetricsChart({
  data,
  timeRange,
  title = "Metrics Overview",
}: MetricsChartProps) {
  const chartData = useMemo(() => {
    return data.map((item) => ({
      ...item,
      time: formatDate(item.timestamp),
      fullTime: new Date(item.timestamp).toLocaleTimeString(),
    }));
  }, [data]);

  const averageValue = useMemo(() => {
    if (data.length === 0) return 0;
    const sum = data.reduce((acc, item) => acc + item.value, 0);
    return Math.round(sum / data.length);
  }, [data]);

  const maxValue = useMemo(() => {
    return Math.max(...data.map((item) => item.value), 0);
  }, [data]);

  const minValue = useMemo(() => {
    return Math.min(...data.map((item) => item.value), Infinity);
  }, [data]);

  return (
    <div className="bg-gradient-to-br from-white to-gray-50/50 dark:from-gray-800 dark:to-gray-900/50 rounded-2xl shadow-xl border border-gray-200/50 dark:border-gray-700/50 p-6 lg:p-8 hover:shadow-2xl transition-all duration-300">
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg">
            <svg
              className="w-5 h-5 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
              />
            </svg>
          </div>
          <h2 className="text-xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">
            {title}
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-xl p-4 border border-blue-200/50 dark:border-blue-800/50">
            <div className="text-xs font-semibold text-blue-600 dark:text-blue-400 mb-1">
              Average
            </div>
            <div className="text-2xl font-bold text-blue-700 dark:text-blue-300">
              {averageValue}
            </div>
          </div>
          <div className="bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-xl p-4 border border-green-200/50 dark:border-green-800/50">
            <div className="text-xs font-semibold text-green-600 dark:text-green-400 mb-1">
              Maximum
            </div>
            <div className="text-2xl font-bold text-green-700 dark:text-green-300">
              {maxValue}
            </div>
          </div>
          <div className="bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-xl p-4 border border-purple-200/50 dark:border-purple-800/50">
            <div className="text-xs font-semibold text-purple-600 dark:text-purple-400 mb-1">
              Minimum
            </div>
            <div className="text-2xl font-bold text-purple-700 dark:text-purple-300">
              {minValue}
            </div>
          </div>
        </div>
      </div>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis
            dataKey="time"
            stroke="#6b7280"
            fontSize={12}
            tick={{ fill: "#6b7280" }}
          />
          <YAxis stroke="#6b7280" fontSize={12} tick={{ fill: "#6b7280" }} />
          <Tooltip
            contentStyle={{
              backgroundColor: "#fff",
              border: "1px solid #e5e7eb",
              borderRadius: "6px",
            }}
            labelStyle={{ color: "#111827" }}
          />
          <Legend />
          <Line
            type="monotone"
            dataKey="value"
            stroke="#3b82f6"
            strokeWidth={2}
            dot={false}
            name="Value"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
