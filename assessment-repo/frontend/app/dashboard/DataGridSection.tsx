"use client";

import { useEffect, useState } from "react";
import { getStatus } from "@/lib/api-client";
import { StatusUpdate } from "@/lib/types";
import DataGrid from "@/components/DataGrid";
import Loading from "@/components/Loading";
import ErrorDisplay from "@/components/ErrorDisplay";

export default function DataGridSection() {
  const [data, setData] = useState<StatusUpdate[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true);
        setError(null);
        const statuses = await getStatus();
        setData(statuses);
      } catch (err) {
        setError(err instanceof Error ? err : new Error("Failed to load data"));
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  if (loading) return <Loading />;
  if (error) return <ErrorDisplay error={error} onRetry={() => window.location.reload()} />;

  return <DataGrid data={data} searchable filterable />;
}
