"use client";

import { useEffect, useMemo, useState } from "react";
import { TimeSeriesData } from "@/api/mock-data";
import { formatTimestamp } from "@/lib/format-timestamp";
import { markPerformance, measurePerformance } from "@/lib/performance";

type Props = {
  data: TimeSeriesData[];
};

const DataGrid = ({ data }: Props) => {
  const [search, setSearch] = useState("");

  const filtered = useMemo(
    () =>
      data.filter(
        (row) => row.timestamp.toLowerCase().includes(search.toLowerCase()) || row.value.toString().includes(search)
      ),
    [data, search]
  );

  useEffect(() => {
    markPerformance("data-grid-render-start");
    measurePerformance("data-grid-render", "data-grid-render-start", "data-grid-render-end");
  }, []);

  useEffect(() => {
    markPerformance("data-grid-update-start");
    measurePerformance("data-grid-update", "data-grid-update-start", "data-grid-update-end");
  }, [filtered]);

  return (
    <div className="bg-white dark:bg-gray-800 rounded shadow p-4">
      <h2 className="text-lg font-semibold mb-2">Data Grid</h2>
      <input
        className="mb-2 p-2 border rounded w-full dark:bg-gray-700 dark:border-gray-600"
        placeholder="Search timestamp or value"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        aria-label="Search data"
      />
      <div className="overflow-x-auto">
        <table className="min-w-full text-sm" role="table" aria-label="Metrics Data Table">
          <caption className="sr-only">Metrics Data Table</caption>
          <thead>
            <tr>
              <th className="px-2 py-1 text-left" scope="col">
                Timestamp
              </th>
              <th className="px-2 py-1 text-left" scope="col">
                Value
              </th>
            </tr>
          </thead>
          <tbody>
            {filtered.length > 0 ? (
              filtered.map((row) => (
                <tr key={row.timestamp}>
                  <td className="px-2 py-1">{formatTimestamp(row.timestamp)}</td>
                  <td className="px-2 py-1">{row.value}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={2} className="text-center text-gray-400 py-4">
                  No data
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DataGrid;
