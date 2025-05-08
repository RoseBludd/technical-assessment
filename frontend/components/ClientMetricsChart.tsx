"use client";

import React, { useState, useEffect } from "react";
import { TimeSeriesData } from "../api/mock-data";
import { Loading, Error as ErrorComponent, DataStateWrapper } from "./index";

// Time range selector component with improved styling
const TimeRangeSelector = ({
  onChange,
  initialValue = "day",
}: {
  onChange: (range: "hour" | "day" | "week") => void;
  initialValue?: "hour" | "day" | "week";
}) => {
  const [selected, setSelected] = useState<"hour" | "day" | "week">(
    initialValue
  );

  const handleChange = (range: "hour" | "day" | "week") => {
    setSelected(range);
    onChange(range);
  };

  return (
    <div className="inline-flex items-center rounded-lg bg-gray-100 dark:bg-gray-700/50 p-1">
      {["hour", "day", "week"].map((range) => (
        <button
          key={range}
          onClick={() => handleChange(range as "hour" | "day" | "week")}
          className={`px-4 py-1.5 text-sm font-medium rounded-md transition-all ${
            selected === range
              ? "bg-white dark:bg-gray-800 text-blue-600 dark:text-blue-400 shadow-sm"
              : "text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white"
          }`}
        >
          {range.charAt(0).toUpperCase() + range.slice(1)}
        </button>
      ))}
    </div>
  );
};

// Chart component with improved visuals
const Chart = ({
  data,
  timeRange = "day",
}: {
  data: TimeSeriesData[];
  timeRange?: "hour" | "day" | "week";
}) => {
  // Find the maximum value to scale the chart
  const maxValue = Math.max(...data.map((item) => item.value), 100);

  const formatTime = (timestamp: string) => {
    const date = new Date(timestamp);

    // Format based on the selected time range
    switch (timeRange) {
      case "hour":
        // For hourly data, show minutes (e.g., "10:15 AM")
        return date.toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        });

      case "day":
        // For daily data, show hours (e.g., "10 AM")
        return date.toLocaleTimeString([], { hour: "numeric" });

      case "week":
        // For weekly data, show day names (e.g., "Mon")
        return date.toLocaleDateString([], { weekday: "short" });

      default:
        return date.toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        });
    }
  };

  return (
    <div className="h-80 bg-white dark:bg-gray-800 p-4 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm">
      {/* Chart container */}
      <div className="w-full h-full flex flex-col">
        {/* Y-axis labels */}
        <div className="flex h-full">
          <div className="w-12 flex flex-col justify-between pr-2 text-xs text-gray-500 dark:text-gray-400 font-medium">
            <span>{maxValue}</span>
            <span>{Math.round(maxValue * 0.75)}</span>
            <span>{Math.round(maxValue * 0.5)}</span>
            <span>{Math.round(maxValue * 0.25)}</span>
            <span>0</span>
          </div>

          {/* Chart area */}
          <div className="flex-grow relative h-full">
            {/* Horizontal grid lines */}
            <div className="absolute inset-0 flex flex-col justify-between">
              {[0, 1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="border-t border-gray-100 dark:border-gray-700 w-full h-0"
                />
              ))}
            </div>

            {/* Data points and lines */}
            <div className="absolute inset-0">
              <svg
                className="w-full h-full"
                preserveAspectRatio="none"
                viewBox="0 0 100 100"
                vectorEffect="non-scaling-stroke"
              >
                <defs>
                  <linearGradient
                    id="chartGradient"
                    x1="0%"
                    y1="0%"
                    x2="0%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor="rgba(59, 130, 246, 0.3)" />
                    <stop offset="100%" stopColor="rgba(59, 130, 246, 0)" />
                  </linearGradient>

                  {/* Adding a subtle glow effect for the line */}
                  <filter id="glow" height="130%">
                    <feGaussianBlur
                      in="SourceGraphic"
                      stdDeviation="1"
                      result="blur"
                    />
                    <feComposite
                      in="SourceGraphic"
                      in2="blur"
                      operator="over"
                    />
                  </filter>
                </defs>

                {/* Area fill */}
                {data.length > 0 && (
                  <path
                    d={`
                      M${0},${100 - (data[0].value / maxValue) * 100}
                      ${data
                        .map(
                          (point, i) =>
                            `L${(i / (data.length - 1)) * 100},${
                              100 - (point.value / maxValue) * 100
                            }`
                        )
                        .join(" ")}
                      L${100},${100} L${0},${100} Z
                    `}
                    fill="url(#chartGradient)"
                  />
                )}

                {data.length > 0 && (
                  <path
                    d={`
                      M${0},${100 - (data[0].value / maxValue) * 100}
                      ${data
                        .map(
                          (point, i) =>
                            `L${(i / (data.length - 1)) * 100},${
                              100 - (point.value / maxValue) * 100
                            }`
                        )
                        .join(" ")}
                    `}
                    fill="none"
                    stroke="#3b82f6"
                    strokeWidth="0.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    filter="url(#glow)"
                    vectorEffect="non-scaling-stroke"
                  />
                )}
              </svg>
            </div>
          </div>
        </div>{" "}
        {/* X-axis labels with improved styling */}
        <div className="flex mt-4 border-t border-gray-100 dark:border-gray-700 pt-2">
          <div className="w-12" /> {/* Spacing to align with chart */}
          <div className="flex-grow flex justify-between text-xs font-medium text-gray-500 dark:text-gray-400">
            {data
              .filter((_, i) => {
                // Adjust the number of labels based on time range
                const divisor =
                  timeRange === "hour" ? 6 : timeRange === "week" ? 7 : 5;
                return i % Math.max(1, Math.floor(data.length / divisor)) === 0;
              })
              .map((point, i) => (
                <span key={i}>{formatTime(point.timestamp)}</span>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// Client component that handles fetching data and time range changes
export default function ClientMetricsChart({
  initialData,
}: {
  initialData: TimeSeriesData[];
}) {
  const [data, setData] = useState<TimeSeriesData[]>(initialData);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [currentTimeRange, setCurrentTimeRange] = useState<
    "hour" | "day" | "week"
  >("day");

  const handleRangeChange = async (range: "hour" | "day" | "week") => {
    setIsLoading(true);
    setError(null);
    setCurrentTimeRange(range);

    try {
      // Fetch data from our API route handler
      const response = await fetch(`/api/metrics?range=${range}`);
      if (!response.ok) {
        throw new Error(`Failed to fetch metrics data: ${response.status}`);
      }
      const newData = await response.json();
      setData(newData);
    } catch (err) {
      console.error("Failed to fetch metrics data:", err);
      setError("Failed to load data. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };
  return (
    <div>
      {/* Improved header with inline control placement */}
      <div className="flex flex-wrap justify-between items-center mb-6">
        {" "}
        <div className="mb-2 md:mb-0">
          <div className="flex items-center">
            <div className="w-3 h-10 bg-blue-500 rounded-r mr-3"></div>
            <div>
              <h3 className="text-lg font-semibold text-gray-800 dark:text-white">
                Performance Overview
              </h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Real-time metrics tracking
              </p>
            </div>
          </div>
        </div>
        <TimeRangeSelector
          onChange={handleRangeChange}
          initialValue={currentTimeRange}
        />
      </div>
      {/* Using the DataStateWrapper component */}
      <div className="h-80">
        <div className="h-full bg-white dark:bg-gray-800 rounded-lg border border-gray-100 dark:border-gray-700 shadow-sm overflow-hidden">
          {" "}
          <DataStateWrapper
            isLoading={isLoading}
            error={error ? new globalThis.Error(error) : null}
            data={data}
            loadingMessage="Loading data..."
            errorMessage={error || "Failed to load data"}
            onRetry={() => handleRangeChange(currentTimeRange)}
            isEmpty={(data) => data.length === 0}
            emptyTitle="No Metrics Data"
            emptyMessage="There are no metrics available for the selected time range."
          >
            {(data) => <Chart data={data} timeRange={currentTimeRange} />}
          </DataStateWrapper>
        </div>
      </div>
    </div>
  );
}
