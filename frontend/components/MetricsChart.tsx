"use client";

import { useEffect } from "react";
import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { NameType, Payload, ValueType } from "recharts/types/component/DefaultTooltipContent";
import { TooltipProps } from "recharts/types/component/Tooltip";
import { TimeSeriesData } from "@/api/mock-data";
import { formatTimestamp } from "@/lib/format-timestamp";
import { markPerformance, measurePerformance } from "@/lib/performance";

type TPayload = Payload<ValueType, NameType>;

type CustomTooltipProps = Pick<TooltipProps<ValueType, NameType>, "active" | "payload"> & {
  label: string;
};

type Props = {
  data: TimeSeriesData[];
};

export const CustomTooltip = ({ active, payload, label }: CustomTooltipProps) => {
  if (!active || !payload || !payload.length) return null;

  const isDark = typeof window !== "undefined" && document.documentElement.getAttribute("data-theme") === "dark";
  const className = isDark ? "bg-gray-800 text-gray-100 border-gray-700" : "bg-white text-gray-900 border-gray-200";

  return (
    <div className={`rounded p-2 shadow text-xs border ${className}`}>
      <div className="font-semibold mb-1">{formatTimestamp(label)}</div>
      {payload.map((entry: TPayload, idx: number) => (
        <div key={idx} className="flex items-center gap-2">
          <span className="inline-block w-2 h-2 rounded-full" style={{ background: entry.color }}></span>
          <span>
            {entry.name}: <b>{entry.value}</b>
          </span>
        </div>
      ))}
    </div>
  );
};

const MetricsChart = ({ data }: Props) => {
  useEffect(() => {
    markPerformance("metrics-chart-render-start");

    // Measure after the next paint to ensure the chart is rendered
    requestAnimationFrame(() => {
      measurePerformance("metrics-chart-render", "metrics-chart-render-start", "metrics-chart-render-end");
    });
  }, [data]);

  return (
    <div className="bg-white dark:bg-gray-800 rounded shadow p-4 min-h-[200px]">
      <h2 className="text-lg font-semibold mb-2">Metrics Chart</h2>
      <ResponsiveContainer width="100%" height={200}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis dataKey="timestamp" tick={{ fontSize: 10 }} tickFormatter={formatTimestamp} />
          <YAxis tick={{ fontSize: 10 }} />
          <Tooltip
            content={({ active, payload, label }) => <CustomTooltip active={active} payload={payload} label={label} />}
            labelFormatter={formatTimestamp}
          />
          <Line
            type="monotone"
            dataKey="value"
            stroke="#2563eb"
            strokeWidth={2}
            dot={false}
            isAnimationActive={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default MetricsChart;
