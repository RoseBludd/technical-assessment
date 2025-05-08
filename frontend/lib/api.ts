import { fetchMetrics, fetchStatus } from "../api/mock-data";

export async function getMetrics() {
  try {
    return await fetchMetrics();
  } catch (e) {
    console.error(e);
    throw new Error("Failed to fetch metrics");
  }
}

export async function getStatus() {
  try {
    return await fetchStatus();
  } catch (e) {
    console.error(e);
    throw new Error("Failed to fetch status");
  }
}
