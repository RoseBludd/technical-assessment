import { StatusCards } from "@/components/StatusCards";
import { MetricsChart } from "@/components/MetricsChart";
import { DataGrid } from "@/components/DataGrid";

export default function Home() {
  return (
    <div className="flex mx-auto items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-10">
      <main className="w-full flex flex-col gap-[32px] row-start-2 items-center sm:items-start">
        <StatusCards />
        <MetricsChart />
        <DataGrid />
      </main>
    </div>
  );
}
