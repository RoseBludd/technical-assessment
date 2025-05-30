import { Suspense } from "react";
import StatusCards from "../src/components/StatusCards";
import PerformanceMonitor from "../src/components/PerformanceMonitor";
import Loading from "../src/components/Loading";
import DataGrid from "../src/components/DataGrid";

export default function Dashboard() {
  return (
    <div className="container max-w-7xl mx-auto px-4 py-6">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-10">
        <div className="lg:col-span-3 space-y-6">
          <div className="dashboard-card transition-all duration-300 ease-in-out">
            <h2 className="text-xl font-semibold text-slate-700 dark:text-slate-500 mb-4 flex items-center">
              <svg
                className="w-5 h-5 mr-2 text-primary"
                fill="currentColor"
                viewBox="0 0 20 20"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M5 3a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2V5a2 2 0 00-2-2H5zM5 11a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2v-2a2 2 0 00-2-2H5zM11 5a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V5zM14 11a1 1 0 011 1v1h1a1 1 0 110 2h-1v1a1 1 0 11-2 0v-1h-1a1 1 0 110-2h1v-1a1 1 0 011-1z" />
              </svg>
              System Status
            </h2>
            <Suspense fallback={<Loading />}>
              <StatusCards />
            </Suspense>
          </div>
        </div>
        <div className="performance-card transform transition-transform duration-300 ease-in-out hover:scale-[1.02]">
          <Suspense fallback={<Loading />}>
            <PerformanceMonitor />
          </Suspense>
        </div>
      </div>

      <section className="dashboard-card mb-10 transition-all duration-300 ease-in-out">
        <h2 className="text-xl font-semibold text-slate-700 dark:text-slate-500 mb-4 flex items-center">
          <svg
            className="w-5 h-5 mr-2 text-primary"
            fill="currentColor"
            viewBox="0 0 20 20"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fillRule="evenodd"
              d="M5 4a3 3 0 00-3 3v6a3 3 0 003 3h10a3 3 0 003-3V7a3 3 0 00-3-3H5zm-1 9v-1h5v2H5a1 1 0 01-1-1zm7 1h4a1 1 0 001-1v-1h-5v2zm0-4h5V8h-5v2zM9 8H4v2h5V8z"
              clipRule="evenodd"
            />
          </svg>
          Data Overview
        </h2>
        <Suspense fallback={<Loading />}>
          <DataGrid />
        </Suspense>
      </section>
    </div>
  );
}
