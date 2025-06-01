import { render, screen } from "@testing-library/react";
import AsyncMetricsChart from "@/components/AsyncMetricsChart";
import { TimeSeriesData } from "@/api/mock-data";
import * as dataFetch from "@/lib/data-fetch";
import * as mockApi from "@/api/mock-data";

// Mock fetchWithRetry
jest.mock("@/lib/data-fetch", () => ({
  __esModule: true,
  default: jest.fn(),
}));

// Mock MetricsChart component
jest.mock("@/components/MetricsChart", () => ({
  __esModule: true,
  default: jest.fn(() => <div data-testid="mock-metrics-chart">Mock MetricsChart</div>),
}));

const mockMetricsData: TimeSeriesData[] = [{ timestamp: "2023-01-01T00:00:00Z", value: 50 }];

describe("AsyncMetricsChart", () => {
  const mockedFetchWithRetry = dataFetch.default as jest.Mock;
  const MockedMetricsChart = require("@/components/MetricsChart").default as jest.Mock;

  beforeEach(() => {
    mockedFetchWithRetry.mockReset();
    MockedMetricsChart.mockClear();
  });

  it("fetches metrics and renders MetricsChart with fetched data", async () => {
    mockedFetchWithRetry.mockImplementation(() => Promise.resolve(mockMetricsData));
    render(await AsyncMetricsChart());

    expect(mockedFetchWithRetry).toHaveBeenCalledWith(mockApi.fetchMetrics);
    expect(await screen.findByTestId("mock-metrics-chart")).toBeInTheDocument();
    expect(MockedMetricsChart).toHaveBeenCalledWith({ data: mockMetricsData }, {});
  });

  it("passes empty array to MetricsChart if fetching fails or returns empty", async () => {
    mockedFetchWithRetry.mockImplementation(() => Promise.resolve([]));
    render(await AsyncMetricsChart());

    expect(await screen.findByTestId("mock-metrics-chart")).toBeInTheDocument();
    expect(MockedMetricsChart).toHaveBeenCalledWith({ data: [] }, {});
  });
});
