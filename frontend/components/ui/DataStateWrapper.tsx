import React from "react";
import Loading from "./Loading";
import Error from "./Error";
import EmptyState from "./EmptyState";

interface DataStateWrapperProps<T> {
  isLoading: boolean;
  error: Error | null;
  data: T | null | undefined;
  loadingMessage?: string;
  errorMessage?: string;
  emptyMessage?: string;
  emptyTitle?: string;
  onRetry?: () => void;
  children: (data: T) => React.ReactNode;
  isEmpty?: (data: T) => boolean;
  renderEmpty?: () => React.ReactNode;
}

export default function DataStateWrapper<T>({
  isLoading,
  error,
  data,
  loadingMessage = "Loading data...",
  errorMessage = "Failed to load data",
  emptyMessage = "No data available",
  emptyTitle = "No Results",
  onRetry,
  children,
  isEmpty = (data) => Array.isArray(data) && data.length === 0,
  renderEmpty,
}: DataStateWrapperProps<T>) {
  if (isLoading) {
    return <Loading message={loadingMessage} />;
  }

  if (error) {
    return <Error message={errorMessage} retry={onRetry} />;
  }

  if (!data || (data && isEmpty(data))) {
    if (renderEmpty) {
      return renderEmpty();
    }
    return (
      <EmptyState
        title={emptyTitle}
        message={emptyMessage}
        action={onRetry ? { label: "Retry", onClick: onRetry } : undefined}
      />
    );
  }

  return <>{children(data)}</>;
}
