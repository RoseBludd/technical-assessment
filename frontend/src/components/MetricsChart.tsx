"use client";

import { Bar, BarChart, CartesianGrid, Line, LineChart, XAxis } from "recharts";

import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { Metric, TimeRange } from "@/lib/definitions";
import { format } from "date-fns";
import { useState } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

const chartData = [
  { month: "January", desktop: 186, mobile: 80 },
  { month: "February", desktop: 305, mobile: 200 },
  { month: "March", desktop: 237, mobile: 120 },
  { month: "April", desktop: 73, mobile: 190 },
  { month: "May", desktop: 209, mobile: 130 },
  { month: "June", desktop: 214, mobile: 140 },
];

const chartConfig = {
  value: {
    label: "Visits",
    color: "#22c55e",
  },
} satisfies ChartConfig;

export default function MetricsChart({
  data,
  timeRange,
}: {
  data: Metric[];
  timeRange: TimeRange;
}) {
  const [chartType, setChartType] = useState<"line" | "bar">("line");
  return (
    <div className="min-h-[200px] w-full border border-muted p-4 flex flex-col gap-4">
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
        <p className="text-2xl font-bold uppercase">Metrics - {timeRange}</p>
        <Select
          defaultValue={chartType}
          onValueChange={(value) => setChartType(value as "line" | "bar")}
        >
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Select a fruit" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="line">Line</SelectItem>
            <SelectItem value="bar">Bar</SelectItem>
          </SelectContent>
        </Select>
      </div>
      {chartType === "line" && (
        <ChartContainer config={chartConfig} className="w-full h-full">
          <LineChart accessibilityLayer data={data}>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="timestamp"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              minTickGap={32}
              tickFormatter={(value: string) => {
                return format(new Date(value), "MMM dd");
              }}
            />
            <ChartTooltip
              content={
                <ChartTooltipContent
                  labelFormatter={(value: string) => {
                    return format(new Date(value), "Pp");
                  }}
                />
              }
            />
            <Line
              dataKey="value"
              type="monotone"
              stroke="var(--color-primary)"
              strokeWidth={2}
              dot={false}
            />
          </LineChart>
        </ChartContainer>
      )}

      {chartType === "bar" && (
        <ChartContainer config={chartConfig} className="w-full h-full">
          <BarChart accessibilityLayer data={data}>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="timestamp"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              minTickGap={32}
              tickFormatter={(value: string) => {
                return format(new Date(value), "MMM dd");
              }}
            />
            <ChartTooltip
              content={
                <ChartTooltipContent
                  labelFormatter={(value: string) => {
                    return format(new Date(value), "Pp");
                  }}
                />
              }
            />
            <Bar dataKey="value" fill="var(--color-primary)" radius={4} />
          </BarChart>
        </ChartContainer>
      )}
    </div>
  );
}
