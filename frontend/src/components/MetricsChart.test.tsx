import { render, screen, waitFor, fireEvent } from "@testing-library/react";
import { MetricsChart } from "./MetricsChart";
import * as api from "@/app/api/mock-data";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import "@testing-library/jest-dom";

const mockData = [
  { timestamp: new Date(Date.now() - 60000).toISOString(), value: 100 },
  { timestamp: new Date(Date.now() - 120000).toISOString(), value: 120 },
];

function renderWithClient(ui: React.ReactElement) {
  const queryClient = new QueryClient();
  return render(
    <QueryClientProvider client={queryClient}>{ui}</QueryClientProvider>
  );
}

describe("MetricsChart", () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  it("shows loading state initially", async () => {
    jest
      .spyOn(api, "fetchMetrics")
      .mockImplementation(() => new Promise(() => {}));
    renderWithClient(<MetricsChart />);
    expect(screen.getByRole("status")).toBeInTheDocument();
  });

  it("shows error and retry button on fetch failure", async () => {
    jest.spyOn(api, "fetchMetrics").mockRejectedValue(new Error("fail"));
    renderWithClient(<MetricsChart />);
    await waitFor(() =>
      expect(screen.getByText(/failed to load/i)).toBeInTheDocument()
    );
    expect(screen.getByRole("button", { name: /retry/i })).toBeInTheDocument();
  });

  it("retries when retry button is clicked", async () => {
    const spy = jest
      .spyOn(api, "fetchMetrics")
      .mockRejectedValueOnce(new Error("fail"))
      .mockResolvedValueOnce(mockData);
    renderWithClient(<MetricsChart />);
    await waitFor(() =>
      expect(screen.getByText(/failed to load/i)).toBeInTheDocument()
    );
    fireEvent.click(screen.getByRole("button", { name: /retry/i }));
    await waitFor(() =>
      expect(screen.getByText(/metrics/i)).toBeInTheDocument()
    );
    expect(spy).toHaveBeenCalledTimes(2);
  });

  it("renders chart and time range buttons on success", async () => {
    jest.spyOn(api, "fetchMetrics").mockResolvedValue(mockData);
    renderWithClient(<MetricsChart />);
    await waitFor(() =>
      expect(screen.getByText(/metrics/i)).toBeInTheDocument()
    );
    // Check for time range buttons
    expect(screen.getByRole("button", { name: /hour/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /day/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /week/i })).toBeInTheDocument();
    // Check for chart SVG
    expect(screen.getByText(/metrics/i).closest(".w-full")).toBeInTheDocument();
  });
});
