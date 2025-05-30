"use client";
import React from "react";
import { useState, useEffect } from "react";
import { fetchData, DataItem } from "../../api/mock-data";
import { useDebounce } from "../../hooks/debounce";
import { fetchWithRetry } from "../../hooks/fetch-utils";
export default function DataGrid() {
  const [data, setData] = useState<DataItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [sortField, setSortField] = useState<keyof DataItem>("id");
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("asc");
  const [searchTerm, setSearchTerm] = useState("");
  const [mounted, setMounted] = useState(false);

  // Use debounced search
  const debouncedSearchTerm = useDebounce(searchTerm, 300);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);

    fetchWithRetry(() => fetchData(), "grid-data", {
      maxRetries: 3,
      retryDelay: 1000,
    })
      .then((d: DataItem[]) => {
        if (!cancelled) setData(d);
      })
      .catch(() => {
        if (!cancelled) setError("Failed to load data");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  // Sort and filter data
  const sortedAndFilteredData = [...data]
    .filter((item) =>
      Object.values(item).some((value) =>
        value
          .toString()
          .toLowerCase()
          .includes(debouncedSearchTerm.toLowerCase())
      )
    )
    .sort((a, b) => {
      const aValue = a[sortField];
      const bValue = b[sortField];

      if (aValue === bValue) return 0;

      const compareResult = aValue < bValue ? -1 : 1;
      return sortDirection === "asc" ? compareResult : -compareResult;
    });

  const toggleSort = (field: keyof DataItem) => {
    if (field === sortField) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortDirection("asc");
    }
  };

  const renderSortIndicator = (field: keyof DataItem) => {
    if (sortField !== field) return null;

    return (
      <span className="ml-1 text-blue-600 dark:text-blue-400">
        {sortDirection === "asc" ? (
          <svg
            className="inline-block w-3 h-3 sm:w-4 sm:h-4"
            fill="currentColor"
            viewBox="0 0 20 20"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fillRule="evenodd"
              d="M14.707 12.707a1 1 0 01-1.414 0L10 9.414l-3.293 3.293a1 1 0 01-1.414-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 010 1.414z"
              clipRule="evenodd"
            />
          </svg>
        ) : (
          <svg
            className="inline-block w-3 h-3 sm:w-4 sm:h-4"
            fill="currentColor"
            viewBox="0 0 20 20"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fillRule="evenodd"
              d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
              clipRule="evenodd"
            />
          </svg>
        )}
      </span>
    );
  };

  if (!mounted) return null;

  if (loading) {
    return (
      <div className="datagrid-container w-full">
        <div className="mb-3 sm:mb-4 flex">
          <div className="h-8 sm:h-10 bg-slate-200 dark:bg-slate-700/50 rounded-md w-full animate-pulse"></div>
        </div>
        <div className="overflow-hidden rounded-lg sm:rounded-xl shadow-md bg-white dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 transition-all duration-300">
          <div className="animate-pulse">
            <div className="border-b border-slate-200 dark:border-slate-700 p-3 sm:p-4 bg-slate-100 dark:bg-slate-700/30">
              <div className="h-4 sm:h-6 bg-slate-200 dark:bg-slate-700 rounded w-1/4"></div>
            </div>
            {[...Array(5)].map((_, i) => (
              <div
                key={i}
                className="border-b border-slate-200 dark:border-slate-700/50 last:border-0 p-3 sm:p-4 flex gap-2 sm:gap-3"
              >
                <div className="h-4 sm:h-6 bg-slate-200 dark:bg-slate-700 rounded w-1/12"></div>
                <div className="h-4 sm:h-6 bg-slate-200 dark:bg-slate-700 rounded w-2/5"></div>
                <div className="h-4 sm:h-6 bg-slate-200 dark:bg-slate-700 rounded w-1/4"></div>
                <div className="h-4 sm:h-6 bg-slate-200 dark:bg-slate-700 rounded w-1/5"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="datagrid-container">
        <div className="p-4 sm:p-6 rounded-lg sm:rounded-xl border border-red-500/30 bg-red-100/80 dark:bg-red-500/10 text-center shadow-md transition-all duration-300">
          <svg
            className="w-8 h-8 sm:w-10 sm:h-10 mx-auto mb-2 sm:mb-3 text-red-500 dark:text-red-300"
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
          <p className="text-red-600 dark:text-red-300 font-semibold text-base sm:text-lg mb-2">
            {error}
          </p>
          <p className="text-slate-700 dark:text-slate-300 text-sm sm:text-base mb-3 sm:mb-4">
            There was a problem loading the data. Please try again.
          </p>
          <button
            onClick={() => {
              setLoading(true);
              setError(null);
            }}
            className="px-3 py-1.5 sm:px-4 sm:py-2 bg-slate-200 hover:bg-slate-300 dark:bg-slate-700 dark:hover:bg-slate-600 text-slate-800 dark:text-white rounded-md transition-colors shadow-md text-sm sm:text-base"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="datagrid-container w-full">
      <div className="mb-4 sm:mb-6 relative">
        <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
          <svg
            className="w-3.5 h-3.5 sm:w-4 sm:h-4 search-icon"
            fill="currentColor"
            viewBox="0 0 20 20"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fillRule="evenodd"
              d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z"
              clipRule="evenodd"
            />
          </svg>
        </div>
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search data..."
          className="search-input w-full p-2 sm:p-3 rounded-lg border text-sm sm:text-base focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        />
      </div>

      <div className="overflow-x-auto">
        <table className="data-table min-w-full divide-y rounded-lg shadow-md border">
          <thead>
            <tr>
              {["id", "name", "category", "value"].map((field) => (
                <th
                  key={field}
                  onClick={() => toggleSort(field as keyof DataItem)}
                  className="px-3 py-2 sm:px-4 sm:py-3 text-left text-xs sm:text-sm font-medium uppercase tracking-wider cursor-pointer hover:bg-opacity-70 transition-colors"
                >
                  {field.charAt(0).toUpperCase() + field.slice(1)}
                  {renderSortIndicator(field as keyof DataItem)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y">
            {sortedAndFilteredData.length === 0 ? (
              <tr>
                <td
                  colSpan={4}
                  className="px-3 py-4 sm:px-4 sm:py-5 text-sm sm:text-base text-center"
                >
                  No data found matching your search criteria
                </td>
              </tr>
            ) : (
              sortedAndFilteredData.map((item) => (
                <tr key={item.id} className="transition-colors">
                  <td className="px-3 py-2 sm:px-4 sm:py-3 text-xs sm:text-sm whitespace-nowrap">
                    {item.id}
                  </td>
                  <td className="px-3 py-2 sm:px-4 sm:py-3 text-xs sm:text-sm whitespace-nowrap">
                    {item.name}
                  </td>
                  <td className="px-3 py-2 sm:px-4 sm:py-3 text-xs sm:text-sm whitespace-nowrap">
                    {item.category}
                  </td>
                  <td className="px-3 py-2 sm:px-4 sm:py-3 text-xs sm:text-sm whitespace-nowrap">
                    {item.value}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
      <div className="mt-3 sm:mt-4 text-xs sm:text-sm text-right text-slate-500 dark:text-slate-400">
        {sortedAndFilteredData.length} items
      </div>
    </div>
  );
}
