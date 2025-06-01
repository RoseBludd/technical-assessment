import { render, screen } from "@testing-library/react";
import StatusCards from "@/components/StatusCards";
import { StatusUpdate } from "@/api/mock-data";
import * as dataFetch from "@/lib/data-fetch";

// Mock the data-fetch module
jest.mock("@/lib/data-fetch", () => ({
  __esModule: true,
  default: jest.fn(),
}));

const mockStatusData: StatusUpdate[] = [
  {
    id: "1",
    status: "healthy",
    message: "All systems online",
    timestamp: new Date().toISOString(),
  },
  {
    id: "2",
    status: "warning",
    message: "High database latency detected",
    timestamp: new Date().toISOString(),
  },
  {
    id: "3",
    status: "error",
    message: "API response time exceeded threshold",
    timestamp: new Date().toISOString(),
  },
];

describe("StatusCards", () => {
  const mockedFetchWithRetry = dataFetch.default as jest.Mock;

  beforeEach(() => {
    mockedFetchWithRetry.mockReset();
  });

  it("renders status cards with correct labels and values", async () => {
    mockedFetchWithRetry.mockImplementation(() => Promise.resolve(mockStatusData));
    render(await StatusCards());

    expect(await screen.findByText("All systems online")).toBeInTheDocument();
    expect(await screen.findByText("High database latency detected")).toBeInTheDocument();
    expect(await screen.findByText("API response time exceeded threshold")).toBeInTheDocument();
    expect(await screen.findByText("healthy")).toBeInTheDocument();
    expect(await screen.findByText("warning")).toBeInTheDocument();
    expect(await screen.findByText("error")).toBeInTheDocument();
  });

  it("shows 'No status data' when status is empty", async () => {
    mockedFetchWithRetry.mockImplementation(() => Promise.resolve([]));
    render(await StatusCards());

    expect(await screen.findByText(/No status data/i)).toBeInTheDocument();
  });
});
