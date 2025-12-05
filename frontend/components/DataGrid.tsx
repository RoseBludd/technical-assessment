"use client";

import { fetchMetrics } from "api/mock-data";
import TimeRangeSelector from "./TimeRangeSelector";
import { useEffect, useState } from "react";

export default function DataGrid({
  range,
  setRange,
}: {
  range: "hour" | "day" | "week";
  setRange: (value: any) => void;
}) {
  const [data, setData] = useState<any[]>([]);

  const loadData = async () => {
    const result = await fetchMetrics(range);
    setData(result);
  };

  useEffect(() => {
    loadData();
  }, [range]);

  return (
    <div className="p-4 border rounded bg-white dark:bg-gray-800">
      <h2 className="font-semibold text-lg mb-3">Metrics Table</h2>

      {/* Scrollable container */}
      <div className="max-h-64 overflow-y-auto border rounded">
        <table className="w-full text-sm border-collapse">
          <thead className="sticky top-0 bg-gray-100 dark:bg-gray-700">
            <tr className="border-b">
              <th className="p-2 text-left">Timestamp</th>
              <th className="p-2 text-left">Value</th>
            </tr>
          </thead>
          <tbody>
            {data.map((r) => (
              <tr
                key={r.timestamp}
                className="border-b hover:bg-gray-50 dark:hover:bg-gray-700"
              >
                <td className="p-2">{r.timestamp}</td>
                <td className="p-2">{r.value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
