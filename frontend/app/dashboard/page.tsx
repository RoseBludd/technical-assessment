import { Suspense } from "react";
import { AsyncDataGrid, AsyncMetricsChart, ErrorBoundary, Loading, StatusCards, ThemeToggle } from "@/components";

const DashboardPage = () => (
  <main className="dashboard-layout p-4 flex flex-col gap-6">
    <div className="flex justify-end">
      <ThemeToggle />
    </div>
    <ErrorBoundary>
      <section>
        <Suspense fallback={<Loading />}>
          <StatusCards />
        </Suspense>
      </section>
      <section>
        <Suspense fallback={<Loading />}>
          <AsyncMetricsChart />
        </Suspense>
      </section>
      <section>
        <Suspense fallback={<Loading />}>
          <AsyncDataGrid />
        </Suspense>
      </section>
    </ErrorBoundary>
  </main>
);

export default DashboardPage;
