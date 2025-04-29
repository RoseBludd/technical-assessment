import { ModeToggle } from "@/components/ModeToggle";
import RefreshDataButton from "@/components/RefreshDataButton";
import SelectTimeRange from "@/components/SelectTimeRange";
import { refreshData } from "@/lib/actions";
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
    <div className="flex flex-col gap-4 p-4 sm:p-8">
      <div className="flex justify-end gap-2 items-center">
        <RefreshDataButton action={refreshData} />
        <SelectTimeRange defaultValue={parsedTimeRange} />
        <ModeToggle />
      </div>
      <div className="flex  flex-col lg:flex-row gap-2">
        <div className="flex flex-col w-full">
          <MetricsChart data={data} timeRange={parsedTimeRange} />
          <DataGrid data={data} />
        </div>
        <StatusCards status={status} />
      </div>
    </div>
  );
}
