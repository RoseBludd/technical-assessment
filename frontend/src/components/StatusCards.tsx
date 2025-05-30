"use client";
import React from "react";
import { useEffect, useState } from "react";
import { fetchStatus, StatusUpdate } from "../../api/mock-data";
import { fetchWithRetry } from "../../hooks/fetch-utils";
import { useTheme } from "../../lib/ThemeContext";

const statusColors: Record<StatusUpdate["status"], string> = {
  healthy: "border-green-500/30 bg-green-100/80 dark:bg-green-500/10",
  warning: "border-amber-500/30 bg-amber-100/80 dark:bg-amber-500/10",
  error: "border-red-500/30 bg-red-100/80 dark:bg-red-500/10",
};

const statusTextColors: Record<StatusUpdate["status"], string> = {
  healthy: "text-green-600 dark:text-green-300",
  warning: "text-amber-600 dark:text-amber-300",
  error: "text-red-600 dark:text-red-300",
};

const statusIcons: Record<StatusUpdate["status"], JSX.Element> = {
  healthy: (
    <svg
      className="w-4 h-4 sm:w-5 sm:h-5"
      fill="currentColor"
      viewBox="0 0 20 20"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        fillRule="evenodd"
        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
        clipRule="evenodd"
      />
    </svg>
  ),
  warning: (
    <svg
      className="w-4 h-4 sm:w-5 sm:h-5"
      fill="currentColor"
      viewBox="0 0 20 20"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        fillRule="evenodd"
        d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z"
        clipRule="evenodd"
      />
    </svg>
  ),
  error: (
    <svg
      className="w-4 h-4 sm:w-5 sm:h-5"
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
  ),
};

export default function StatusCards() {
  const { theme } = useTheme();
  const [statuses, setStatuses] = useState<StatusUpdate[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);

    fetchWithRetry(() => fetchStatus(), "status-updates", {
      maxRetries: 3,
      retryDelay: 1000,
    })
      .then((d: StatusUpdate[]) => {
        if (!cancelled) setStatuses(d);
      })
      .catch(() => {
        if (!cancelled) setError("Failed to load status");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  if (loading)
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
        {[...Array(3)].map((_, i) => (
          <div
            key={i}
            className="status-card animate-pulse p-3 sm:p-4 flex items-start gap-2 sm:gap-3"
          >
            <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-slate-300 dark:bg-slate-600/50 flex-shrink-0"></div>
            <div className="flex-1 space-y-2 sm:space-y-3">
              <div className="h-3 sm:h-4 bg-slate-300 dark:bg-slate-600/50 rounded-full w-1/3"></div>
              <div className="h-2 sm:h-3 bg-slate-300 dark:bg-slate-600/50 rounded-full w-3/4"></div>
              <div className="h-2 bg-slate-300 dark:bg-slate-600/50 rounded-full w-1/4"></div>
            </div>
          </div>
        ))}
      </div>
    );

  if (error)
    return (
      <div className="p-4 sm:p-6 bg-red-100 dark:bg-red-500/10 border border-red-500/30 rounded-xl text-red-600 dark:text-red-300 font-medium text-center shadow-lg">
        <svg
          className="w-5 h-5 sm:w-6 sm:h-6 mx-auto mb-2"
          fill="currentColor"
          viewBox="0 0 20 20"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
            clipRule="evenodd"
          />
        </svg>
        {error}
      </div>
    );

  return (
    <div
      className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 md:gap-4"
      role="region"
      aria-label="System status cards"
    >
      {statuses.map((s) => (
        <div
          key={s.id}
          className={`status-card p-3 sm:p-4 rounded-lg border ${
            statusColors[s.status]
          } transition-all duration-300 ease-in-out hover:shadow-md`}
          aria-label={`Status: ${s.status}. ${s.message}`}
        >
          <div className="flex items-center gap-2 mb-2">
            <span className={`${statusTextColors[s.status]}`}>
              {statusIcons[s.status]}
            </span>
            <h3
              className={`capitalize font-semibold text-xs sm:text-sm ${
                statusTextColors[s.status]
              }`}
            >
              {s.status}
              <span className="ml-2 inline-block w-1.5 h-1.5 rounded-full animate-pulse bg-current opacity-70"></span>
            </h3>
          </div>
          <p className="text-slate-700 dark:text-slate-500 text-xs sm:text-sm ml-5 sm:ml-7">
            {s.message}
          </p>
          <div className="text-subtitle mt-2 ml-5 sm:ml-7 flex items-center opacity-70 text-xs">
            <svg
              className="w-3 h-3 mr-1"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            {new Date(s.timestamp).toLocaleString()}
          </div>
        </div>
      ))}
    </div>
  );
}
