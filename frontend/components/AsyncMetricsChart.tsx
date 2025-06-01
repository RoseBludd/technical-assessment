import { fetchMetrics } from "@/api/mock-data";
import fetchWithRetry from "@/lib/data-fetch";
import MetricsChart from "./MetricsChart";

const AsyncMetricsChart = async () => {
  const data = await fetchWithRetry(fetchMetrics);

  return <MetricsChart data={data} />;
};

export default AsyncMetricsChart;
