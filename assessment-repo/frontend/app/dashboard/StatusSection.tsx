"use client";

import { useEffect, useState } from "react";
import { getStatus } from "@/lib/api-client";
import { StatusUpdate } from "@/lib/types";
import StatusCards, { StatusList } from "@/components/StatusCards";
import Loading from "@/components/Loading";
import ErrorDisplay from "@/components/ErrorDisplay";

export default function StatusSection() {
  const [statuses, setStatuses] = useState<StatusUpdate[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true);
        setError(null);
        const data = await getStatus();
        setStatuses(data);
      } catch (err) {
        setError(err instanceof Error ? err : new Error("Failed to load status"));
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  if (loading) return <Loading />;
  if (error) return <ErrorDisplay error={error} onRetry={() => window.location.reload()} />;

  return (
    <>
      <StatusCards statuses={statuses} />
      <StatusList statuses={statuses} />
    </>
  );
}
