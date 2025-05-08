import React from "react";

interface LoadingProps {
  message?: string;
  className?: string;
}

export default function Loading({ message, className = "" }: LoadingProps) {
  return (
    <div
      className={`flex flex-col justify-center items-center p-8 w-full ${className}`}
    >
      <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-b-4 border-blue-600 dark:border-blue-400 mb-2"></div>
      {message && (
        <p className="text-gray-600 dark:text-gray-400 mt-2">{message}</p>
      )}
    </div>
  );
}
