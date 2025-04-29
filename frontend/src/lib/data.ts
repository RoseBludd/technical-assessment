import { unstable_cache } from "next/cache";
import { fetchMetrics, fetchStatus } from "../../api/mock-data";
import { TimeRange } from "./definitions";

export const getMetrics = unstable_cache(
  async (timeRange: TimeRange) => {
    return fetchMetrics(timeRange);
  },
  ["metrics"],
  {
    revalidate: 60, // Cache for 60 seconds
    tags: ["metrics"],
  }
);

export const getStatus = unstable_cache(
  async () => {
    return fetchStatus();
  },
  ["status"],
  {
    revalidate: 60,
    tags: ["status"],
  }
);
