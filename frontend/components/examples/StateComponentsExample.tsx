import React, { useState } from "react";
import { Card, Loading, Error, EmptyState, DataStateWrapper } from "../";

// Mock data and state for demonstration
type ExampleData = { id: number; name: string }[];

export function BasicExamples() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <Card title="Loading State">
        <Loading message="Loading content..." />
      </Card>

      <Card title="Error State">
        <Error
          message="Failed to load data. Please try again."
          retry={() => alert("Retrying...")}
        />
      </Card>

      <Card title="Empty State">
        <EmptyState
          title="No Results Found"
          message="Try adjusting your search or filters to find what you're looking for."
          action={{
            label: "Clear Filters",
            onClick: () => alert("Clearing filters..."),
          }}
        />
      </Card>
    </div>
  );
}

export function DataWrapperExample() {
  const [state, setState] = useState<{
    isLoading: boolean;
    error: Error | null;
    data: ExampleData | null;
  }>({
    isLoading: true,
    error: null,
    data: null,
  });

  const loadData = () => {
    setState({ isLoading: true, error: null, data: null });

    // Simulate API call
    setTimeout(() => {
      // Toggle between these states to see different UI states

      // Success with data
      setState({
        isLoading: false,
        error: null,
        data: [
          { id: 1, name: "Item 1" },
          { id: 2, name: "Item 2" },
          { id: 3, name: "Item 3" },
        ],
      });

      // Empty data
      // setState({ isLoading: false, error: null, data: [] });

      // Error state
      // setState({
      //   isLoading: false,
      //   error: new Error("Failed to fetch data"),
      //   data: null
      // });
    }, 1500);
  };

  // Load data on mount
  React.useEffect(() => {
    loadData();
  }, []);

  return (
    <Card title="Data Wrapper Example">
      <DataStateWrapper
        isLoading={state.isLoading}
        error={state.error}
        data={state.data}
        onRetry={loadData}
        loadingMessage="Fetching items..."
        errorMessage="Could not load items. Please try again."
        emptyMessage="No items found."
      >
        {(data) => (
          <div className="space-y-2">
            {data.map((item) => (
              <div
                key={item.id}
                className="p-3 bg-gray-100 dark:bg-gray-700 rounded-md"
              >
                {item.name}
              </div>
            ))}
          </div>
        )}
      </DataStateWrapper>
    </Card>
  );
}
