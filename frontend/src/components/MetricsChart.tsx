"use client";
import React from "react";
import { useEffect, useState, useMemo } from "react";
import { fetchMetrics, TimeSeriesData } from "../../api/mock-data";
import { useTheme } from "../../lib/ThemeContext";
import { fetchWithRetry } from "../../hooks/fetch-utils";

export default function MetricsChart() {
  const { theme } = useTheme();
  const [data, setData] = useState<TimeSeriesData[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [hoveredPoint, setHoveredPoint] = useState<number | null>(null);
  const [timeRange, setTimeRange] = useState<"hour" | "day" | "week">("day");

  useEffect(() => {
    let cancelled = false;
    setLoading(true);

    fetchWithRetry(() => fetchMetrics(timeRange), `metrics-${timeRange}`, {
      maxRetries: 3,
      retryDelay: 1000,
    })
      .then((d: TimeSeriesData[]) => {
        if (!cancelled) setData(d);
      })
      .catch((e: unknown) => {
        if (!cancelled) setError("Failed to load metrics");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [timeRange]);

  // Always call useMemo, even if data is null, to keep hook order consistent
  const { points, min, max, avg } = useMemo(() => {
    const safeData = data ?? [];
    const width = 600;
    const height = 200;
    const padding = 32;
    const values = safeData.map((d) => d.value);
    const min = values.length ? Math.min(...values) : 0;
    const max = values.length ? Math.max(...values) : 0;
    const avg = values.length
      ? Math.round(
          (values.reduce((sum, val) => sum + val, 0) / values.length) * 100
        ) / 100
      : 0;

    const points = safeData.map((d, i) => {
      const x =
        padding + (i * (width - 2 * padding)) / (safeData.length - 1 || 1);
      const y =
        height -
        padding -
        ((d.value - min) / (max - min || 1)) * (height - 2 * padding);
      return { x, y, value: d.value, timestamp: d.timestamp };
    });
    return { points, min, max, avg };
  }, [data]);

  if (loading)
    return (
      <div className="bg-gradient-to-br from-blue-50/90 via-white/90 to-blue-100/80 dark:from-gray-800 dark:via-gray-800/90 dark:to-gray-900 rounded-lg sm:rounded-xl md:rounded-2xl shadow-lg p-3 sm:p-4 md:p-6 lg:p-8 max-w-full w-full mx-auto border border-blue-100 dark:border-gray-700">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4 sm:mb-6">
          <div className="h-6 sm:h-8 bg-slate-200 dark:bg-slate-700 rounded w-32 sm:w-48 animate-pulse"></div>
          <div className="flex flex-wrap gap-2 sm:gap-4">
            {[...Array(3)].map((_, i) => (
              <div
                key={i}
                className="h-5 sm:h-6 bg-slate-200 dark:bg-slate-700 rounded w-12 sm:w-16 animate-pulse"
              ></div>
            ))}
          </div>
        </div>
        <div className="w-full">
          <div className="h-32 sm:h-40 md:h-48 lg:h-64 bg-slate-200 dark:bg-slate-700 rounded animate-pulse"></div>
        </div>
      </div>
    );
  if (error)
    return (
      <div className="rounded-lg sm:rounded-xl p-4 sm:p-6 bg-red-100 dark:bg-red-900/20 border border-red-200 dark:border-red-800/30 text-center">
        <svg
          className="w-8 h-8 sm:w-10 sm:h-10 mx-auto mb-2 text-red-500 dark:text-red-400"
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
        <p className="text-red-700 dark:text-red-300 font-medium text-sm sm:text-base">
          {error}
        </p>
      </div>
    );
  if (!data) return null;

  // Responsive chart dimensions
  const aspectRatio = 3;
  const width = 600;
  const height = 200;
  const padding = 32;

  return (
    <div
      className="bg-gradient-to-br from-blue-50/90 via-white/90 to-blue-100/80 dark:from-gray-800 dark:via-gray-800/90 dark:to-gray-900 rounded-lg sm:rounded-xl md:rounded-2xl shadow-lg p-3 sm:p-4 md:p-6 lg:p-8 max-w-full w-full mx-auto border border-blue-100 dark:border-gray-700"
      role="region"
      aria-label="Metrics line chart"
    >
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4 sm:mb-6">
        <div>
          <h2 className="text-lg sm:text-xl md:text-2xl font-bold tracking-tight text-blue-900 dark:text-blue-200">
            Metrics{" "}
            <span className="opacity-70 text-sm sm:text-base">
              {timeRange === "hour"
                ? "(Last Hour)"
                : timeRange === "day"
                ? "(Last 24h)"
                : "(Last Week)"}
            </span>
          </h2>
          <div className="flex mt-2 space-x-2 text-xs">
            <button
              onClick={() => setTimeRange("hour")}
              className={`px-2 py-1 rounded-md text-xs transition-colors ${
                timeRange === "hour"
                  ? "bg-blue-500 text-white"
                  : "bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300"
              }`}
            >
              Hour
            </button>
            <button
              onClick={() => setTimeRange("day")}
              className={`px-2 py-1 rounded-md text-xs transition-colors ${
                timeRange === "day"
                  ? "bg-blue-500 text-white"
                  : "bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300"
              }`}
            >
              Day
            </button>
            <button
              onClick={() => setTimeRange("week")}
              className={`px-2 py-1 rounded-md text-xs transition-colors ${
                timeRange === "week"
                  ? "bg-blue-500 text-white"
                  : "bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300"
              }`}
            >
              Week
            </button>
          </div>
        </div>
        <div className="flex flex-wrap gap-2 sm:gap-4 text-xs sm:text-sm">
          <span className="bg-blue-100 dark:bg-blue-900/40 px-2 py-1 rounded-md">
            Min:{" "}
            <span className="font-semibold text-green-600 dark:text-green-400">
              {min}
            </span>
          </span>
          <span className="bg-blue-100 dark:bg-blue-900/40 px-2 py-1 rounded-md">
            Avg:{" "}
            <span className="font-semibold text-blue-600 dark:text-blue-400">
              {avg}
            </span>
          </span>
          <span className="bg-blue-100 dark:bg-blue-900/40 px-2 py-1 rounded-md">
            Max:{" "}
            <span className="font-semibold text-red-600 dark:text-red-400">
              {max}
            </span>
          </span>
        </div>
      </div>
      <div className="w-full overflow-x-auto pb-2 relative">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="w-full h-32 sm:h-40 md:h-48 lg:h-64"
          aria-label="Time series metrics line chart"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="lineGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.7" />
              <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.1" />
            </linearGradient>
            <linearGradient id="fillGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.01" />
            </linearGradient>
            <filter id="glow">
              <feGaussianBlur stdDeviation="2" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>

          <g className="grid-lines text-gray-300 dark:text-gray-700">
            {Array.from({ length: 5 }).map((_, i) => (
              <line
                key={`h-grid-${i}`}
                x1={padding}
                y1={padding + i * ((height - 2 * padding) / 4)}
                x2={width - padding}
                y2={padding + i * ((height - 2 * padding) / 4)}
                stroke="currentColor"
                strokeWidth="1"
                strokeDasharray="5,5"
              />
            ))}
            {data.length > 0 &&
              Array.from({ length: 5 }).map((_, i) => (
                <line
                  key={`v-grid-${i}`}
                  x1={padding + i * ((width - 2 * padding) / 4)}
                  y1={padding}
                  x2={padding + i * ((width - 2 * padding) / 4)}
                  y2={height - padding}
                  stroke="currentColor"
                  strokeWidth="1"
                  strokeDasharray="5,5"
                />
              ))}
          </g>

          <path
            d={`M${points.map((p) => `${p.x},${p.y}`).join(" L")} L${
              points[points.length - 1]?.x
            },${height - padding} L${points[0]?.x},${height - padding} Z`}
            fill="url(#fillGradient)"
            opacity="0.7"
          />

          <path
            d={`M${points.map((p) => `${p.x},${p.y}`).join(" L")}`}
            fill="none"
            stroke="url(#lineGradient)"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            filter="url(#glow)"
          />

          {points.map((point, i) => (
            <g
              key={`point-${i}`}
              onMouseEnter={() => setHoveredPoint(i)}
              onMouseLeave={() => setHoveredPoint(null)}
            >
              <circle
                cx={point.x}
                cy={point.y}
                r={hoveredPoint === i ? 6 : 4}
                fill={hoveredPoint === i ? "#1d4ed8" : "#3b82f6"}
                stroke="white"
                strokeWidth="1.5"
                className="cursor-pointer transition-all duration-150"
              />
              {hoveredPoint === i && (
                <g>
                  <rect
                    x={point.x - 40}
                    y={point.y - 40}
                    width="80"
                    height="30"
                    rx="4"
                    fill="rgba(30, 41, 59, 0.9)"
                    className="pointer-events-none"
                  />
                  <text
                    x={point.x}
                    y={point.y - 20}
                    textAnchor="middle"
                    fill="white"
                    fontSize="12"
                    fontWeight="bold"
                    className="pointer-events-none"
                  >
                    {point.value}
                  </text>
                  <text
                    x={point.x}
                    y={point.y - 25}
                    textAnchor="middle"
                    fill="white"
                    fontSize="10"
                    className="pointer-events-none hidden sm:block"
                  >
                    {new Date(point.timestamp).toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </text>
                </g>
              )}
            </g>
          ))}

          <line
            x1={padding}
            y1={height - padding}
            x2={width - padding}
            y2={height - padding}
            stroke="#94a3b8"
            strokeWidth="1.5"
          />
          <line
            x1={padding}
            y1={padding}
            x2={padding}
            y2={height - padding}
            stroke="#94a3b8"
            strokeWidth="1.5"
          />
        </svg>
      </div>
      <div className="mt-2 grid grid-cols-3 sm:grid-cols-5 gap-1 text-center text-xs sm:text-sm text-slate-600 dark:text-slate-400">
        {points
          .filter((_, i) => i % Math.ceil(points.length / 5) === 0)
          .map((point, i) => (
            <div key={`label-${i}`} className="truncate">
              {new Date(point.timestamp).toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
              })}
            </div>
          ))}
      </div>
    </div>
  );
}
