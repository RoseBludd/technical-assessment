import { render, screen, waitFor, fireEvent } from "@testing-library/react";
import { DataGrid } from "./DataGrid";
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

describe("DataGrid", () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  it("shows loading state initially", async () => {
    jest
      .spyOn(api, "fetchMetrics")
      .mockImplementation(() => new Promise(() => {}));
    renderWithClient(<DataGrid />);
    expect(screen.getByRole("status")).toBeInTheDocument();
  });

  it("shows error and retry button on fetch failure", async () => {
    jest.spyOn(api, "fetchMetrics").mockRejectedValue(new Error("fail"));
    renderWithClient(<DataGrid />);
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
    renderWithClient(<DataGrid />);
    await waitFor(() =>
      expect(screen.getByText(/failed to load/i)).toBeInTheDocument()
    );
    fireEvent.click(screen.getByRole("button", { name: /retry/i }));
    await waitFor(() =>
      expect(screen.getByText(/data table/i)).toBeInTheDocument()
    );
    expect(spy).toHaveBeenCalledTimes(2);
  });

  it("renders table, headers, and rows on success", async () => {
    jest.spyOn(api, "fetchMetrics").mockResolvedValue(mockData);
    renderWithClient(<DataGrid />);
    await waitFor(() =>
      expect(screen.getByText(/data table/i)).toBeInTheDocument()
    );
    // Check for time range buttons
    expect(screen.getByRole("button", { name: /hour/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /day/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /week/i })).toBeInTheDocument();
    // Check for table headers
    expect(screen.getByText(/timestamp/i)).toBeInTheDocument();
    expect(screen.getByText(/value/i)).toBeInTheDocument();
    // Check for table rows
    for (const row of mockData) {
      await waitFor(() =>
        expect(
          screen.getByText(new RegExp(row.value.toString(), "i"))
        ).toBeInTheDocument()
      );
    }
  });
});
