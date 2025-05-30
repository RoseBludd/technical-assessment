"use client";

import { useEffect, useState } from "react";
import { fetchPerformanceMetrics, Metrics } from "../../api/mock-data";
import { fetchWithRetry } from "../../hooks/fetch-utils";
const MetricBar = ({
  value,
  label,
  color,
  lightColor,
}: {
  value: number;
  label: string;
  color: string;
  lightColor: string;
}) => {
  // Ensure value is between 0-100
  const safeValue = Math.min(100, Math.max(0, value));

  return (
    <div className="space-y-1.5">
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-2">
          {label === "CPU" && (
            <svg
              className="w-4 h-4 text-cyan-600 dark:text-cyan-300"
              fill="currentColor"
              viewBox="0 0 20 20"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                fillRule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zM6.75 9.25a.75.75 0 000 1.5h6.5a.75.75 0 000-1.5h-6.5z"
                clipRule="evenodd"
              />
            </svg>
          )}
          {label === "Memory" && (
            <svg
              className="w-4 h-4 text-purple-600 dark:text-purple-300"
              fill="currentColor"
              viewBox="0 0 20 20"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M5 3a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2V5a2 2 0 00-2-2H5zM5 11a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2v-2a2 2 0 00-2-2H5zM11 5a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V5zM14 11a1 1 0 011 1v1h1a1 1 0 110 2h-1v1a1 1 0 11-2 0v-1h-1a1 1 0 110-2h1v-1a1 1 0 011-1z" />
            </svg>
          )}
          {label === "Network" && (
            <svg
              className="w-4 h-4 text-emerald-600 dark:text-emerald-300"
              fill="currentColor"
              viewBox="0 0 20 20"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                fillRule="evenodd"
                d="M12 4a2 2 0 012 2v4a2 2 0 01-2 2H8a2 2 0 01-2-2V6a2 2 0 012-2h4zm-2 9a3 3 0 100 6 3 3 0 000-6zm-4-9a2 2 0 00-2 2v4a2 2 0 002 2h4v-4a4 4 0 00-4-4H6z"
                clipRule="evenodd"
              />
            </svg>
          )}
          {label === "Disk" && (
            <svg
              className="w-4 h-4 text-amber-600 dark:text-amber-300"
              fill="currentColor"
              viewBox="0 0 20 20"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                fillRule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zM4.332 8.027a6.012 6.012 0 011.912-2.706C6.512 5.73 6.974 6 7.5 6A1.5 1.5 0 019 7.5V8a2 2 0 004 0 2 2 0 011.523-1.943A5.977 5.977 0 0116 10c0 .34-.028.675-.083 1H15a2 2 0 00-2 2v2.197A5.973 5.973 0 0110 16v-2a2 2 0 00-2-2 2 2 0 01-2-2 2 2 0 00-1.668-1.973z"
                clipRule="evenodd"
              />
            </svg>
          )}
          <span className="text-sm font-medium text-slate-700 dark:text-slate-500">
            {label}
          </span>
        </div>
        <div className="text-sm font-mono font-medium text-slate-700 dark:text-slate-300">
          {safeValue.toFixed(1)}%
        </div>
      </div>

      <div className="h-2 w-full bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden relative">
        <div
          className={`h-full rounded-full ${lightColor} dark:${color} transition-all duration-500 ease-out`}
          style={{ width: `${safeValue}%` }}
        >
          {safeValue > 90 && (
            <div className="absolute inset-0 animate-pulse opacity-75 bg-current"></div>
          )}
        </div>
      </div>
    </div>
  );
};

export default function PerformanceMonitor() {
  const [metrics, setMetrics] = useState<Metrics | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      fetchWithRetry(() => fetchPerformanceMetrics(), "performance-metrics", {
        maxRetries: 2,
        retryDelay: 1000,
      })
        .then((data: Metrics) => {
          setMetrics(data);
          setLoading(false);
        })
        .catch((err) => {
          console.error("Failed to fetch metrics:", err);
          setError("Failed to load performance metrics");
          setLoading(false);
        });
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  if (loading) {
    return (
      <div className="performance-card animate-pulse">
        <div className="p-5 space-y-4">
          <div className="h-4 bg-slate-300 dark:bg-slate-600/50 rounded-full w-1/2 mb-6"></div>
          {[...Array(4)].map((_, i) => (
            <div key={i} className="space-y-2">
              <div className="flex justify-between">
                <div className="h-3 bg-slate-300 dark:bg-slate-600/50 rounded-full w-1/4"></div>
                <div className="h-3 bg-slate-300 dark:bg-slate-600/50 rounded-full w-1/6"></div>
              </div>
              <div className="h-2 bg-slate-300 dark:bg-slate-600/50 rounded-full w-full"></div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="performance-card">
        <div className="p-5 text-center">
          <svg
            className="w-8 h-8 mx-auto mb-3 text-red-500 dark:text-red-300"
            fill="currentColor"
            viewBox="0 0 20 20"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fillRule="evenodd"
              d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
              clipRule="evenodd"
            />
          </svg>
          <p className="text-red-600 dark:text-red-300 font-medium">{error}</p>
          <button
            className="mt-3 px-4 py-1.5 bg-slate-200 hover:bg-slate-300 dark:bg-slate-700 dark:hover:bg-slate-600 text-slate-800 dark:text-slate-500 text-sm rounded-md transition-colors"
            onClick={() => {
              setLoading(true);
              setError(null);
            }}
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="performance-card">
      <div className="p-5">
        <h2 className="text-lg font-semibold text-slate-700 dark:text-slate-500 mb-4 flex items-center">
          <svg
            className="w-5 h-5 mr-2 text-slate-600 dark:text-slate-300"
            fill="currentColor"
            viewBox="0 0 20 20"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fillRule="evenodd"
              d="M2 10a8 8 0 018-8v8h8a8 8 0 11-16 0z"
              clipRule="evenodd"
            />
            <path
              fillRule="evenodd"
              d="M12 2.252A8.014 8.014 0 0117.748 8H12V2.252z"
              clipRule="evenodd"
            />
          </svg>
          System Performance
        </h2>
        <div className="space-y-4">
          {metrics && (
            <>
              <MetricBar
                value={metrics.cpu}
                label="CPU"
                lightColor="bg-cyan-300"
                color="bg-cyan-500"
              />
              <MetricBar
                value={metrics.memory}
                label="Memory"
                lightColor="bg-purple-300"
                color="bg-purple-500"
              />
              <MetricBar
                value={metrics.network}
                label="Network"
                lightColor="bg-emerald-300"
                color="bg-emerald-500"
              />
              <MetricBar
                value={metrics.disk}
                label="Disk"
                lightColor="bg-amber-300"
                color="bg-amber-500"
              />
            </>
          )}
        </div>
        <div className="mt-4 text-xs text-slate-500 dark:text-slate-400 text-right italic">
          Last updated: {new Date().toLocaleTimeString()}
        </div>
      </div>
    </div>
  );
}
