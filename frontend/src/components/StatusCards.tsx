"use client";

import { StatusUpdate, fetchStatus } from "@/app/api/mock-data";
import { Card } from "@/components/ui/card";
import { toast } from "sonner";
import { Loader2, AlertTriangle, CheckCircle2, XCircle } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";

const statusIcon = {
  healthy: <CheckCircle2 className="text-green-500" aria-label="Healthy" />,
  warning: <AlertTriangle className="text-yellow-500" aria-label="Warning" />,
  error: <XCircle className="text-red-500" aria-label="Error" />,
};

const statusBg = {
  healthy: "bg-green-50 dark:bg-green-900/30",
  warning: "bg-yellow-50 dark:bg-yellow-900/30",
  error: "bg-red-50 dark:bg-red-900/30",
};

export function StatusCards() {
  const {
    data: statuses,
    isLoading,
    isError,
    error,
    refetch,
  } = useQuery<StatusUpdate[], Error>({
    queryKey: ["status"],
    queryFn: fetchStatus,
    retry: 1,
    staleTime: 1000 * 60, // 1 minute
  });

  useEffect(() => {
    if (isError) {
      toast("Failed to load status updates.");
    }
  }, [isError]);

  if (isLoading) {
    return (
      <div className="flex gap-4 w-full">
        {[1, 2, 3].map((i) => (
          <Card
            key={i}
            className="flex-1 animate-pulse h-24 flex items-center justify-center"
          >
            <Loader2 className="animate-spin text-muted-foreground" />
          </Card>
        ))}
      </div>
    );
  }

  if (isError) {
    return (
      <div className="w-full flex flex-col items-center">
        <span className="text-red-500 font-semibold">
          {error?.message || "Failed to load status updates."}
        </span>
        <button
          onClick={() => refetch()}
          className="mt-2 px-3 py-1 rounded bg-primary text-primary-foreground text-sm font-medium border border-primary hover:bg-primary/80 transition-colors"
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col sm:flex-row gap-4 w-full">
      {statuses?.map((status: StatusUpdate) => (
        <Card
          key={status.id}
          className={`flex-1 flex items-center gap-4 p-4 min-h-[96px] ${
            statusBg[status.status as keyof typeof statusBg]
          }`}
          tabIndex={0}
          aria-label={`Status: ${status.status}`}
        >
          <div className="text-2xl" aria-hidden>
            {statusIcon[status.status as keyof typeof statusIcon]}
          </div>
          <div className="flex flex-col">
            <span className="font-semibold capitalize text-lg">
              {status.status}
            </span>
            <span className="text-sm text-muted-foreground">
              {status.message}
            </span>
            <span className="text-xs text-muted-foreground mt-1">
              {new Date(status.timestamp).toLocaleString()}
            </span>
          </div>
        </Card>
      ))}
    </div>
  );
}
