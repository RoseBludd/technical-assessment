import { TimeSeriesData, StatusUpdate, TimeRange, ApiError } from './types';
import { fetchMetrics, fetchStatus } from '../../api/mock-data';

// Utility for handling API errors
const handleApiError = (error: unknown): ApiError => {
  console.error('API Error:', error);
  
  if (error instanceof Error) {
    return {
      message: error.message,
      code: 'API_ERROR',
      status: 500
    };
  }
  
  return {
    message: 'An unknown error occurred',
    code: 'UNKNOWN_ERROR',
    status: 500
  };
};

// Fetch metrics with retry logic
export async function getMetrics(timeRange: TimeRange = 'day', retries = 3): Promise<TimeSeriesData[]> {
  try {
    return await fetchMetrics(timeRange);
  } catch (error) {
    if (retries > 0) {
      console.log(`Retrying metrics fetch. Attempts remaining: ${retries - 1}`);
      // Exponential backoff
      await new Promise(resolve => setTimeout(resolve, 1000 * (4 - retries)));
      return getMetrics(timeRange, retries - 1);
    }
    throw handleApiError(error);
  }
}

// Fetch status updates with retry logic
export async function getStatus(retries = 3): Promise<StatusUpdate[]> {
  try {
    return await fetchStatus();
  } catch (error) {
    if (retries > 0) {
      console.log(`Retrying status fetch. Attempts remaining: ${retries - 1}`);
      // Exponential backoff
      await new Promise(resolve => setTimeout(resolve, 1000 * (4 - retries)));
      return getStatus(retries - 1);
    }
    throw handleApiError(error);
  }
}

// Format timestamp for display
export function formatTimestamp(timestamp: string): string {
  const date = new Date(timestamp);
  return new Intl.DateTimeFormat('en-US', {
    hour: 'numeric',
    minute: 'numeric',
    month: 'short',
    day: 'numeric',
    hour12: true
  }).format(date);
}

// Format relative time (e.g., "5 minutes ago")
export function formatRelativeTime(timestamp: string): string {
  const date = new Date(timestamp);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffSec = Math.floor(diffMs / 1000);
  
  if (diffSec < 60) return `${diffSec} seconds ago`;
  if (diffSec < 3600) return `${Math.floor(diffSec / 60)} minutes ago`;
  if (diffSec < 86400) return `${Math.floor(diffSec / 3600)} hours ago`;
  return `${Math.floor(diffSec / 86400)} days ago`;
}
