"use client"

import { Suspense, useState } from "react";
import MetricsChart from "components/MetricsChart";
import StatusCards from "components/StatusCards";
import DataGrid from "components/DataGrid";
import ThemeToggle from "components/ThemeToggle";

export default function DashboardPage() {
    const [range, setRange] = useState<"hour" | "day" | "week">("day");

  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <ThemeToggle />
      </div>

      <Suspense fallback={<p>Loading chart...</p>}>
        <MetricsChart range={range} setRange={setRange}/>
      </Suspense>

      <Suspense fallback={<p>Loading system status...</p>}>
        <StatusCards />
      </Suspense>

      <Suspense fallback={<p>Loading table...</p>}>
        <DataGrid range={range} setRange={setRange} />
      </Suspense>
    </div>
  );
}
