import DataGrid from "@/components/DataGrid";
import MetricsChart from "@/components/MetricsChart";
import StatusCards from "@/components/StatusCards";

export default async function Dashboard() {
  await new Promise((resolve) => setTimeout(resolve, 5000));
  return (
    <div className="dashboard-layout">
      rendered
      <StatusCards />
      <MetricsChart />
      <DataGrid />
    </div>
  );
}
