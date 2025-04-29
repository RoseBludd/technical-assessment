import { z } from "zod";

export const TimeRangeSchema = z.enum(["hour", "day", "week"]);

export type TimeRange = z.infer<typeof TimeRangeSchema>;

export const MetricSchema = z.object({
  timestamp: z.string(),
  value: z.number(),
});

export type Metric = z.infer<typeof MetricSchema>;
