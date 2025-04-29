"use client";

import { Bar, BarChart, XAxis } from "recharts";

import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { Metric, TimeRange } from "@/lib/definitions";
import { format } from "date-fns";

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
    label: "Value",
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
  return (
    <ChartContainer
      config={chartConfig}
      className="min-h-[200px] w-full border border-muted p-4"
    >
      <BarChart accessibilityLayer data={data}>
        <XAxis
          dataKey="timestamp"
          tickLine={false}
          tickMargin={10}
          axisLine={false}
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
  );
}
