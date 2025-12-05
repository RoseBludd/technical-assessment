"use client";

import { useEffect, useState } from "react";
import { fetchStatus, StatusUpdate } from "api/mock-data";

export default function StatusCards() {
  const [status, setStatus] = useState<StatusUpdate[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadStatus = async () => {
      const data = await fetchStatus();
      setStatus(data);
      setLoading(false);
    };
    loadStatus();
  }, []);

  if (loading) return <p>Loading...</p>;

  return (
    <div className="w-full max-w-6xl mx-auto p-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {status.map((s) => {
          const baseClasses = `
            p-4 rounded-lg border flex flex-col justify-between
            bg-white text-gray-900
            dark:bg-gray-800 dark:text-gray-100
          `;

          const statusClasses =
            s.status === "healthy"
              ? "border-green-500 bg-green-50 dark:bg-green-900/30"
              : s.status === "warning"
              ? "border-yellow-500 bg-yellow-50 dark:bg-yellow-900/30"
              : s.status === "error"
              ? "border-red-500 bg-red-50 dark:bg-red-900/30"
              : "";

          return (
            <div key={s.id} className={`${baseClasses} ${statusClasses}`}>
              <h3 className="text-lg font-semibold capitalize">{s.status}</h3>
              <p className="text-sm text-gray-700 dark:text-gray-300">{s.message}</p>
              <span className="text-xs text-gray-500 dark:text-gray-400 mt-2">
                {new Date(s.timestamp).toLocaleTimeString()}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
