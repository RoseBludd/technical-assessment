"use client";

import { useState, useEffect } from "react";
import { TimeSeriesData, fetchMetrics } from "@/app/api/mock-data";
import { Card } from "@/components/ui/card";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import {
  useReactTable,
  getCoreRowModel,
  flexRender,
  ColumnDef,
} from "@tanstack/react-table";
import { useQuery } from "@tanstack/react-query";

const timeRanges = [
  { label: "Hour", value: "hour" },
  { label: "Day", value: "day" },
  { label: "Week", value: "week" },
] as const;

type TimeRange = (typeof timeRanges)[number]["value"];

const columns: ColumnDef<TimeSeriesData>[] = [
  {
    accessorKey: "timestamp",
    header: "Timestamp",
    cell: (info) => new Date(info.getValue() as string).toLocaleString(),
  },
  {
    accessorKey: "value",
    header: "Value",
    cell: (info) => info.getValue(),
  },
];

export function DataGrid() {
  const [range, setRange] = useState<TimeRange>("day");
  const { data, isLoading, isError, error, refetch } = useQuery<
    TimeSeriesData[],
    Error
  >({
    queryKey: ["metrics-table", range],
    queryFn: () => fetchMetrics(range),
    retry: 1,
    staleTime: 1000 * 60, // 1 minute
  });

  useEffect(() => {
    if (isError) {
      toast("Failed to load data.");
    }
  }, [isError]);

  const table = useReactTable({
    data: data || [],
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  return (
    <Card className="w-full p-4 flex flex-col gap-4">
      <div className="flex items-center justify-between mb-2">
        <h2 className="font-semibold text-lg">Data Table</h2>
        <div className="flex gap-2">
          {timeRanges.map((tr) => (
            <button
              key={tr.value}
              className={`px-3 py-1 rounded text-sm font-medium border transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 ${
                range === tr.value
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-muted text-muted-foreground border-border hover:bg-accent"
              }`}
              onClick={() => setRange(tr.value)}
              aria-pressed={range === tr.value}
            >
              {tr.label}
            </button>
          ))}
        </div>
      </div>
      {isLoading ? (
        <div className="flex items-center justify-center h-48">
          <Loader2 className="animate-spin text-muted-foreground" />
        </div>
      ) : isError ? (
        <div className="flex flex-col items-center justify-center h-48">
          <span className="text-red-500 font-semibold">
            {error?.message || "Failed to load data."}
          </span>
          <button
            onClick={() => refetch()}
            className="mt-2 px-3 py-1 rounded bg-primary text-primary-foreground text-sm font-medium border border-primary hover:bg-primary/80 transition-colors"
          >
            Retry
          </button>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm border rounded-lg">
            <thead>
              {table.getHeaderGroups().map((headerGroup) => (
                <tr key={headerGroup.id}>
                  {headerGroup.headers.map((header) => (
                    <th
                      key={header.id}
                      className="px-4 py-2 text-left bg-muted font-semibold border-b"
                    >
                      {header.isPlaceholder
                        ? null
                        : flexRender(
                            header.column.columnDef.header,
                            header.getContext()
                          )}
                    </th>
                  ))}
                </tr>
              ))}
            </thead>
            <tbody>
              {table.getRowModel().rows.map((row) => (
                <tr key={row.id} className="even:bg-muted/50">
                  {row.getVisibleCells().map((cell) => (
                    <td key={cell.id} className="px-4 py-2 border-b">
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext()
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </Card>
  );
}
