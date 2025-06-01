import { fetchMetrics } from "@/api/mock-data";
import fetchWithRetry from "@/lib/data-fetch";
import DataGrid from "./DataGrid";

const AsyncDataGrid = async () => {
  const data = await fetchWithRetry(fetchMetrics);

  return <DataGrid data={data} />;
};

export default AsyncDataGrid;
