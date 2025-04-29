import SelectTimeRange from "@/components/SelectTimeRange";
import { getMetrics, getStatus } from "@/lib/data";
import { TimeRange, TimeRangeSchema } from "@/lib/definitions";
import DataGrid from "../src/components/DataGrid";
import MetricsChart from "../src/components/MetricsChart";
import StatusCards from "../src/components/StatusCards";

export default async function Dashboard({
  searchParams,
}: {
  searchParams: { timeRange: TimeRange };
}) {
  const { timeRange = "day" } = searchParams;
  const parsedTimeRange = TimeRangeSchema.parse(timeRange); // Ensure the value is valid

  const data = await getMetrics(parsedTimeRange);
  const status = await getStatus();

  return (
    <div className="flex flex-col gap-2 p-4 sm:p-8">
      <SelectTimeRange defaultValue={parsedTimeRange} />
      <div className="flex  flex-col lg:flex-row">
        <StatusCards status={status} />
        <MetricsChart data={data} timeRange={parsedTimeRange} />
        <DataGrid data={data} />
      </div>
    </div>
  );
}
