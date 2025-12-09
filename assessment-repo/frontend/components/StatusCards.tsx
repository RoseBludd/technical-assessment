"use client";

import { useState, useMemo, useEffect } from "react";
import { StatusUpdate } from "@/lib/types";
import { getStatusColor, formatRelativeTime } from "@/lib/utils";
import Pagination from "./Pagination";

interface StatusCardsProps {
  statuses: StatusUpdate[];
}

export default function StatusCards({ statuses }: StatusCardsProps) {
  const statusCounts = statuses.reduce(
    (acc, status) => {
      acc[status.status] = (acc[status.status] || 0) + 1;
      return acc;
    },
    {} as Record<string, number>
  );

  const cards = [
    {
      label: "Healthy",
      count: statusCounts.healthy || 0,
      color: "green",
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
          <path
            fillRule="evenodd"
            d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
            clipRule="evenodd"
          />
        </svg>
      ),
    },
    {
      label: "Warnings",
      count: statusCounts.warning || 0,
      color: "yellow",
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
          <path
            fillRule="evenodd"
            d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z"
            clipRule="evenodd"
          />
        </svg>
      ),
    },
    {
      label: "Errors",
      count: statusCounts.error || 0,
      color: "red",
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
          <path
            fillRule="evenodd"
            d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
            clipRule="evenodd"
          />
        </svg>
      ),
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
      {cards.map((card) => (
        <div
          key={card.label}
          className="group relative bg-gradient-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-900 rounded-2xl shadow-lg hover:shadow-2xl p-6 border border-gray-200/50 dark:border-gray-700/50 transition-all duration-300 transform hover:-translate-y-1 overflow-hidden"
        >
          {/* Background gradient overlay */}
          <div
            className={`absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-300 bg-gradient-to-br ${
              card.color === "green"
                ? "from-green-400 to-emerald-500"
                : card.color === "yellow"
                ? "from-yellow-400 to-amber-500"
                : "from-red-400 to-rose-500"
            }`}
          ></div>
          
          {/* Animated border glow */}
          <div
            className={`absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${
              card.color === "green"
                ? "shadow-[0_0_20px_rgba(34,197,94,0.3)]"
                : card.color === "yellow"
                ? "shadow-[0_0_20px_rgba(234,179,8,0.3)]"
                : "shadow-[0_0_20px_rgba(239,68,68,0.3)]"
            }`}
          ></div>

          <div className="relative z-10 flex items-center justify-between">
            <div className="flex-1">
              <p className="text-sm font-semibold text-gray-600 dark:text-gray-400 mb-1">
                {card.label}
              </p>
              <p
                className={`text-4xl font-extrabold mt-2 bg-gradient-to-r bg-clip-text text-transparent ${
                  card.color === "green"
                    ? "from-green-600 to-emerald-600"
                    : card.color === "yellow"
                    ? "from-yellow-500 to-amber-600"
                    : "from-red-500 to-rose-600"
                }`}
              >
                {card.count}
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
                Active status updates
              </p>
            </div>
            <div
              className={`p-4 rounded-xl bg-gradient-to-br ${
                card.color === "green"
                  ? "from-green-100 to-emerald-100 dark:from-green-900/30 dark:to-emerald-900/30 text-green-600 dark:text-green-400"
                  : card.color === "yellow"
                  ? "from-yellow-100 to-amber-100 dark:from-yellow-900/30 dark:to-amber-900/30 text-yellow-600 dark:text-yellow-400"
                  : "from-red-100 to-rose-100 dark:from-red-900/30 dark:to-rose-900/30 text-red-600 dark:text-red-400"
              } transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-300`}
            >
              {card.icon}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export function StatusList({ statuses }: StatusCardsProps) {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const totalPages = Math.ceil(statuses.length / itemsPerPage);

  const paginatedStatuses = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    return statuses.slice(startIndex, endIndex);
  }, [statuses, currentPage, itemsPerPage]);

  // Reset to page 1 when statuses change
  useEffect(() => {
    setCurrentPage(1);
  }, [statuses]);

  return (
    <div className="bg-gradient-to-br from-white to-gray-50/50 dark:from-gray-800 dark:to-gray-900/50 rounded-2xl shadow-xl border border-gray-200/50 dark:border-gray-700/50 overflow-hidden">
      <div className="p-6 border-b-2 border-gray-200/50 dark:border-gray-700/50 bg-gradient-to-r from-gray-50/50 to-transparent dark:from-gray-800/50">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-gradient-to-br from-green-500 to-emerald-600 rounded-lg">
            <svg
              className="w-5 h-5 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
          <h2 className="text-xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">
            Status Updates
          </h2>
        </div>
      </div>
      <div className="divide-y divide-gray-200 dark:divide-gray-700">
        {paginatedStatuses.length === 0 ? (
          <div className="p-8 text-center text-gray-500 dark:text-gray-400">
            No status updates available
          </div>
        ) : (
          paginatedStatuses.map((status) => (
            <div
              key={status.id}
              className="p-4 hover:bg-gradient-to-r hover:from-blue-50/50 hover:to-indigo-50/50 dark:hover:from-blue-900/10 dark:hover:to-indigo-900/10 transition-all duration-200 border-b border-gray-100 dark:border-gray-800 last:border-0"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-3 flex-1">
                  <div
                    className={`mt-1 flex-shrink-0 w-2 h-2 rounded-full ${
                      status.status === "healthy"
                        ? "bg-green-500"
                        : status.status === "warning"
                        ? "bg-yellow-500"
                        : "bg-red-500"
                    }`}
                  ></div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 dark:text-white">
                      {status.message}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                      {formatRelativeTime(status.timestamp)}
                    </p>
                  </div>
                </div>
                <span
                  className={`px-2 py-1 text-xs font-medium rounded ${
                    status.status === "healthy"
                      ? "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400"
                      : status.status === "warning"
                      ? "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400"
                      : "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400"
                  }`}
                >
                  {status.status}
                </span>
              </div>
            </div>
          ))
        )}
      </div>
      {totalPages > 1 && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
          itemsPerPage={itemsPerPage}
          totalItems={statuses.length}
        />
      )}
    </div>
  );
}
