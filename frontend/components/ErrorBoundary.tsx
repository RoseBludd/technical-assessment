"use client";

import { PropsWithChildren } from "react";
import { useErrorBoundary } from "use-error-boundary";

const ErrorBoundary = ({ children }: PropsWithChildren) => {
  const { ErrorBoundary, didCatch, reset } = useErrorBoundary();

  if (didCatch) {
    return (
      <div className="flex flex-col items-center justify-center bg-red-50 dark:bg-red-900 text-red-700 dark:text-red-200 p-6 rounded shadow">
        <div className="mb-3 text-5xl" aria-hidden="true">
          ⚠️
        </div>
        <h2 className="font-bold text-xl mb-2">Oops! Something went wrong.</h2>
        <button
          onClick={() => reset()}
          className="cursor-pointer px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition"
        >
          Retry
        </button>
      </div>
    );
  }

  return <ErrorBoundary>{children}</ErrorBoundary>;
};

export default ErrorBoundary;
