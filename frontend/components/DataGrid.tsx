"use client";

import React, { useState, useEffect } from "react";
import { fetchStatus, StatusUpdate } from "../api/mock-data";
import {
  Loading,
  Error as ErrorComponent,
  EmptyState,
  DataStateWrapper,
} from "./index";

const getStatusBadge = (status: "healthy" | "warning" | "error") => {
  switch (status) {
    case "healthy":
      return (
        <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-green-100 dark:bg-green-800/40 text-green-800 dark:text-green-300 ring-1 ring-inset ring-green-600/20">
          <span className="mr-1 h-1.5 w-1.5 rounded-full bg-green-500"></span>
          Healthy
        </span>
      );
    case "warning":
      return (
        <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-yellow-100 dark:bg-yellow-800/40 text-yellow-800 dark:text-yellow-300 ring-1 ring-inset ring-yellow-600/20">
          <span className="mr-1 h-1.5 w-1.5 rounded-full bg-yellow-500"></span>
          Warning
        </span>
      );
    case "error":
      return (
        <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-red-100 dark:bg-red-800/40 text-red-800 dark:text-red-300 ring-1 ring-inset ring-red-600/20">
          <span className="mr-1 h-1.5 w-1.5 rounded-full bg-red-500"></span>
          Error
        </span>
      );
    default:
      return null;
  }
};

const formatDateTime = (timestamp: string) => {
  const date = new Date(timestamp);
  return date.toLocaleString(undefined, {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

export default function DataGrid() {
  const [statusData, setStatusData] = useState<StatusUpdate[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const itemsPerPage = 5;

  useEffect(() => {
    async function loadData() {
      try {
        setIsLoading(true);
        const data = await fetchStatus();
        setStatusData(data);
        setError(null);
      } catch (err) {
        setError(err instanceof Error ? err : new Error("Failed to load data"));
      } finally {
        setIsLoading(false);
      }
    }

    loadData();
  }, []);

  // Calculate pagination values
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = statusData.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(statusData.length / itemsPerPage);

  const handlePreviousPage = () => {
    setCurrentPage((prev) => Math.max(prev - 1, 1));
  };

  const handleNextPage = () => {
    setCurrentPage((prev) => Math.min(prev + 1, totalPages));
  };
  // Group by date for better organization
  const groupedByDate = statusData.reduce((acc, item) => {
    const date = new Date(item.timestamp).toLocaleDateString();
    if (!acc[date]) {
      acc[date] = [];
    }
    acc[date].push(item);
    return acc;
  }, {} as Record<string, StatusUpdate[]>);

  const refreshData = async () => {
    try {
      setIsLoading(true);
      const data = await fetchStatus();
      setStatusData(data);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err : new Error("Failed to load data"));
    } finally {
      setIsLoading(false);
    }
  }; // Create the status table component for use within DataStateWrapper
  const StatusTable = ({ data }: { data: StatusUpdate[] }) => {
    if (data.length === 0) {
      return (
        <div className="overflow-hidden rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm bg-white dark:bg-gray-900">
          {" "}
          <EmptyState
            title="No Status Updates"
            message="There are no status updates to display."
            className="py-12"
            action={{
              label: "Refresh",
              onClick: refreshData,
            }}
          />
        </div>
      );
    }

    return (
      <div className="overflow-hidden rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
            <thead className="bg-gray-50 dark:bg-gray-800">
              <tr>
                <th
                  scope="col"
                  className="px-6 py-3.5 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider"
                >
                  Status
                </th>
                <th
                  scope="col"
                  className="px-6 py-3.5 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider"
                >
                  Message
                </th>
                <th
                  scope="col"
                  className="px-6 py-3.5 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider"
                >
                  Time
                </th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-gray-900 divide-y divide-gray-200 dark:divide-gray-800">
              {currentItems.map((item) => (
                <tr
                  key={item.id}
                  className="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors"
                >
                  <td className="px-6 py-4 whitespace-nowrap">
                    {getStatusBadge(item.status)}
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm text-gray-900 dark:text-gray-300 font-medium">
                      {item.message}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-500 dark:text-gray-400">
                      {formatDateTime(item.timestamp)}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {/* Table footer with pagination */}
        <div className="px-6 py-3 flex items-center justify-between border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800">
          <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
            Showing{" "}
            <span className="font-medium mx-1">
              {indexOfFirstItem + 1}-
              {Math.min(indexOfLastItem, statusData.length)}
            </span>{" "}
            of <span className="font-medium mx-1">{statusData.length}</span>{" "}
            results
          </div>
          <div className="inline-flex rounded-md shadow-sm">
            <button
              className="px-3 py-2 text-xs font-medium text-gray-900 dark:text-white bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-l-lg hover:bg-gray-100 dark:hover:bg-gray-700 disabled:opacity-50"
              onClick={handlePreviousPage}
              disabled={currentPage === 1}
            >
              Previous
            </button>
            <button
              className="px-3 py-2 text-xs font-medium text-gray-900 dark:text-white bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 border-l-0 rounded-r-lg hover:bg-gray-100 dark:hover:bg-gray-700 disabled:opacity-50"
              onClick={handleNextPage}
              disabled={currentPage === totalPages || totalPages === 0}
            >
              Next
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div>
      <DataStateWrapper
        isLoading={isLoading}
        error={error}
        data={statusData}
        loadingMessage="Loading status data..."
        errorMessage="Failed to load status data"
        emptyTitle="No Status Updates"
        emptyMessage="There are no status updates to display."
        onRetry={refreshData}
        isEmpty={(data) => data.length === 0}
      >
        {(data) => <StatusTable data={data} />}
      </DataStateWrapper>
    </div>
  );
}
