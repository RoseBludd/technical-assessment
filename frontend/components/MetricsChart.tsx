import React from "react";
import { fetchMetrics } from "../api/mock-data";
import ClientMetricsChart from "./ClientMetricsChart";
import { Error, Card } from "./index";

// Server component for fetching initial data
export default async function MetricsChart() {
  try {
    // Fetch initial data with day time range
    const initialData = await fetchMetrics("day");

    return <ClientMetricsChart initialData={initialData} />;
  } catch (error) {
    // Using our reusable Error component wrapped in a Card for consistent styling
    return (
      <Card className="mb-8" title="Performance Overview">
        <Error message="Failed to load metrics data" className="py-8" />
      </Card>
    );
  }
}
