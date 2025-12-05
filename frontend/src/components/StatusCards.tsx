"use client";

import React, { useState, useEffect } from "react";
import { getStatus } from "@/lib/api-client";
import type { StatusUpdate } from "@/api/mock-data";
import Loading from "./Loading";

function StatusCard({ status }: { status: StatusUpdate }) {
  const statusColors = {
    healthy:
      "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200 border-green-300 dark:border-green-700",
    warning:
      "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200 border-yellow-300 dark:border-yellow-700",
    error:
      "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200 border-red-300 dark:border-red-700",
  };

  return (
    <div className={`p-4 rounded-lg border ${statusColors[status.status]}`}>
      <div className="flex items-center justify-between mb-2">
        <span className="font-semibold capitalize">{status.status}</span>
        <time className="text-sm opacity-75">
          {new Date(status.timestamp).toLocaleTimeString()}
        </time>
      </div>
      <p className="text-sm">{status.message}</p>
    </div>
  );
}

export default function StatusCards() {
  const [statuses, setStatuses] = useState<StatusUpdate[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadStatus = async () => {
      try {
        const data = await getStatus();
        setStatuses(data);
      } catch (error) {
        console.error("Failed to fetch status:", error);
      } finally {
        setIsLoading(false);
      }
    };
    loadStatus();
  }, []);

  if (isLoading) {
    return <Loading />;
  }

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold mb-4">System Status</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {statuses.map((status) => (
          <StatusCard key={status.id} status={status} />
        ))}
      </div>
    </div>
  );
}
