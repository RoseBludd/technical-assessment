import { getMetrics, getStatus, clearCache } from "@/lib/api-client";
import { fetchMetrics, fetchStatus } from "@/api/mock-data";

// Mock the mock-data module
jest.mock("@/api/mock-data", () => ({
  fetchMetrics: jest.fn(),
  fetchStatus: jest.fn(),
}));

describe("api-client", () => {
  beforeEach(() => {
    clearCache();
    jest.clearAllMocks();
  });

  describe("getMetrics", () => {
    it("fetches and caches metrics", async () => {
      const mockData = [
        { timestamp: "2024-01-01T00:00:00Z", value: 100 },
      ];
      (fetchMetrics as jest.Mock).mockResolvedValue(mockData);

      const result = await getMetrics("day");
      expect(result).toEqual(mockData);
      expect(fetchMetrics).toHaveBeenCalledTimes(1);

      // Second call should use cache
      const cachedResult = await getMetrics("day");
      expect(cachedResult).toEqual(mockData);
      expect(fetchMetrics).toHaveBeenCalledTimes(1);
    });

    it("retries on failure", async () => {
      (fetchMetrics as jest.Mock)
        .mockRejectedValueOnce(new Error("Network error"))
        .mockResolvedValueOnce([{ timestamp: "2024-01-01T00:00:00Z", value: 100 }]);

      const result = await getMetrics("day");
      expect(result).toBeDefined();
      expect(fetchMetrics).toHaveBeenCalledTimes(2);
    });
  });

  describe("getStatus", () => {
    it("fetches and caches status", async () => {
      const mockStatus = [
        {
          id: "1",
          status: "healthy" as const,
          message: "All systems operational",
          timestamp: new Date().toISOString(),
        },
      ];
      (fetchStatus as jest.Mock).mockResolvedValue(mockStatus);

      const result = await getStatus();
      expect(result).toEqual(mockStatus);
      expect(fetchStatus).toHaveBeenCalledTimes(1);
    });
  });

  describe("clearCache", () => {
    it("clears the cache", async () => {
      const mockData = [
        { timestamp: "2024-01-01T00:00:00Z", value: 100 },
      ];
      (fetchMetrics as jest.Mock).mockResolvedValue(mockData);

      await getMetrics("day");
      clearCache();
      await getMetrics("day");

      expect(fetchMetrics).toHaveBeenCalledTimes(2);
    });
  });
});
