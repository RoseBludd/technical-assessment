import { render, screen } from "@testing-library/react";
import AsyncDataGrid from "@/components/AsyncDataGrid";
import { TimeSeriesData } from "@/api/mock-data";
import * as dataFetch from "@/lib/data-fetch";
import * as mockApi from "@/api/mock-data";

// Mock fetchWithRetry
jest.mock("@/lib/data-fetch", () => ({
  __esModule: true,
  default: jest.fn(),
}));

// Mock DataGrid component
jest.mock("@/components/DataGrid", () => ({
  __esModule: true,
  default: jest.fn(() => <div data-testid="mock-data-grid">Mock DataGrid</div>),
}));

const mockMetricsData: TimeSeriesData[] = [{ timestamp: "2023-01-02T00:00:00Z", value: 75 }];

describe("AsyncDataGrid", () => {
  const mockedFetchWithRetry = dataFetch.default as jest.Mock;
  const MockedDataGrid = require("@/components/DataGrid").default as jest.Mock;

  beforeEach(() => {
    mockedFetchWithRetry.mockReset();
    MockedDataGrid.mockClear();
  });

  it("fetches metrics and renders DataGrid with fetched data", async () => {
    mockedFetchWithRetry.mockImplementation(() => Promise.resolve(mockMetricsData));
    render(await AsyncDataGrid());

    expect(mockedFetchWithRetry).toHaveBeenCalledWith(mockApi.fetchMetrics);
    expect(await screen.findByTestId("mock-data-grid")).toBeInTheDocument();
    expect(MockedDataGrid).toHaveBeenCalledWith({ data: mockMetricsData }, {});
  });

  it("passes empty array to DataGrid if fetching fails or returns empty", async () => {
    mockedFetchWithRetry.mockImplementation(() => Promise.resolve([]));
    render(await AsyncDataGrid());

    expect(await screen.findByTestId("mock-data-grid")).toBeInTheDocument();
    expect(MockedDataGrid).toHaveBeenCalledWith({ data: [] }, {});
  });
});
