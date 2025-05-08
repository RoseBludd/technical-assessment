import { Suspense } from "react";
import { MetricsChart, DataGrid, StatusCards } from "../components/index";
import Loading from "../components/ui/Loading";

export default function Dashboard() {
  return (
    <div className="space-y-8">
      {/* Dashboard Summary */}
      <div className="bg-gradient-to-r from-blue-500 to-indigo-600 rounded-xl p-6 shadow-lg text-white mb-10">
        <h2 className="text-2xl font-bold mb-2">Dashboard Overview</h2>
        <p className="text-blue-100">
          Monitor your key metrics and system status in real-time
        </p>
      </div>

      {/* Metrics Chart Section - with improved card styling */}
      <section className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
        <div className="p-6">
          <h2 className="text-xl font-semibold text-gray-800 dark:text-white mb-4">
            Performance Metrics
          </h2>
          <Suspense fallback={<Loading />}>
            <MetricsChart />
          </Suspense>
        </div>
      </section>

      {/* Status Cards Section - with improved spacing */}
      <section className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
        <div className="p-6">
          <h2 className="text-xl font-semibold text-gray-800 dark:text-white mb-6">
            System Status
          </h2>
          <Suspense fallback={<Loading />}>
            <StatusCards />
          </Suspense>
        </div>
      </section>

      {/* Data Grid Section - with improved styling */}
      <section className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
        <div className="p-6">
          <h2 className="text-xl font-semibold text-gray-800 dark:text-white mb-4">
            Analytics Data
          </h2>
          <Suspense fallback={<Loading />}>
            <DataGrid />
          </Suspense>
        </div>
      </section>
    </div>
  );
}
