import React from "react";
import { fetchStatus, StatusUpdate } from "../api/mock-data";
import Card from "./ui/Card";
import { Error, EmptyState } from "./index";

// Individual status card component with improved styling
const StatusCard = ({ status }: { status: StatusUpdate }) => {
  const getStatusConfig = () => {
    switch (status.status) {
      case "healthy":
        return {
          bgColor: "bg-green-50 dark:bg-green-900/20",
          textColor: "text-green-700 dark:text-green-300",
          borderColor: "border-green-200 dark:border-green-800",
          borderLeft: "border-l-4 border-l-green-500",
          iconBg: "bg-green-500/10 dark:bg-green-600/20",
          iconColor: "text-green-600 dark:text-green-400",
          icon: (
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 13l4 4L19 7"
              />
            </svg>
          ),
          statusBadge:
            "bg-green-100 dark:bg-green-800/40 text-green-800 dark:text-green-300",
        };
      case "warning":
        return {
          bgColor: "bg-yellow-50 dark:bg-yellow-900/20",
          textColor: "text-yellow-700 dark:text-yellow-300",
          borderColor: "border-yellow-200 dark:border-yellow-800",
          borderLeft: "border-l-4 border-l-yellow-500",
          iconBg: "bg-yellow-500/10 dark:bg-yellow-600/20",
          iconColor: "text-yellow-600 dark:text-yellow-400",
          icon: (
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
              />
            </svg>
          ),
          statusBadge:
            "bg-yellow-100 dark:bg-yellow-800/40 text-yellow-800 dark:text-yellow-300",
        };
      case "error":
        return {
          bgColor: "bg-red-50 dark:bg-red-900/20",
          textColor: "text-red-700 dark:text-red-300",
          borderColor: "border-red-200 dark:border-red-800",
          borderLeft: "border-l-4 border-l-red-500",
          iconBg: "bg-red-500/10 dark:bg-red-600/20",
          iconColor: "text-red-600 dark:text-red-400",
          icon: (
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          ),
          statusBadge:
            "bg-red-100 dark:bg-red-800/40 text-red-800 dark:text-red-300",
        };
      default:
        return {
          bgColor: "bg-gray-50 dark:bg-gray-800",
          textColor: "text-gray-700 dark:text-gray-300",
          borderColor: "border-gray-200 dark:border-gray-700",
          borderLeft: "border-l-4 border-l-gray-400",
          iconBg: "bg-gray-400/10 dark:bg-gray-500/20",
          iconColor: "text-gray-500 dark:text-gray-400",
          icon: null,
          statusBadge:
            "bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-300",
        };
    }
  };

  const {
    bgColor,
    textColor,
    borderColor,
    borderLeft,
    iconBg,
    iconColor,
    icon,
    statusBadge,
  } = getStatusConfig();

  const formatTimestamp = (timestamp: string) => {
    const date = new Date(timestamp);
    const minutes = Math.floor((Date.now() - date.getTime()) / 60000);
    return `${minutes} minutes ago`;
  };

  return (
    <div
      className={`rounded-xl shadow-sm transition-all hover:shadow-md ${bgColor} ${textColor} border ${borderColor} ${borderLeft} overflow-hidden backdrop-blur-sm`}
    >
      <div className="p-5 flex items-start space-x-4">
        <div
          className={`rounded-full ${iconBg} ${iconColor} p-3 flex items-center justify-center shadow-sm flex-shrink-0`}
        >
          {icon}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex justify-between items-start">
            <div className="flex flex-col">
              <span
                className={`inline-flex items-center px-2.5 py-0.5 text-xs font-medium rounded-md ${statusBadge} mb-2 w-fit`}
              >
                {status.status.toUpperCase()}
              </span>
              <h3 className="text-lg font-semibold">{status.message}</h3>
            </div>
            <span className="text-xs px-2.5 py-1 rounded-full bg-white/80 dark:bg-gray-700/80 text-gray-600 dark:text-gray-300 font-medium shadow-sm backdrop-blur-sm ml-2 flex-shrink-0">
              {formatTimestamp(status.timestamp)}
            </span>
          </div>
          <div className="mt-2 flex items-center text-xs font-medium">
            <span className="flex items-center">
              <svg
                className="w-3.5 h-3.5 mr-1 opacity-70"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z"
                  clipRule="evenodd"
                />
              </svg>
              Last updated {new Date(status.timestamp).toLocaleTimeString()}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

// Server component to fetch status data
async function StatusCards() {
  try {
    const statusData = await fetchStatus();

    // Add empty state handling
    if (!statusData || statusData.length === 0) {
      return (
        <Card>
          <EmptyState
            title="No Status Updates"
            message="There are currently no status updates to display."
            className="py-8"
            icon={
              <div className="rounded-full bg-blue-100 dark:bg-blue-800/30 text-blue-600 dark:text-blue-400 p-3">
                <svg
                  className="w-6 h-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
            }
          />
        </Card>
      );
    }

    return (
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {statusData.map((status) => (
          <StatusCard key={status.id} status={status} />
        ))}
      </div>
    );
  } catch (error) {
    return (
      <Card className="border-red-200 dark:border-red-800">
        <Error
          message="Failed to load status updates. Please try refreshing the page."
          className="py-4"
        />
      </Card>
    );
  }
}

export default StatusCards;
