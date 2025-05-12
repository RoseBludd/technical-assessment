import { render, screen, waitFor, fireEvent } from "@testing-library/react";
import { StatusCards } from "./StatusCards";
import * as api from "@/app/api/mock-data";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import "@testing-library/jest-dom";

const mockStatuses = [
  {
    id: "1",
    status: "healthy" as const,
    message: "All systems operational",
    timestamp: new Date(Date.now() - 300000).toISOString(),
  },
  {
    id: "2",
    status: "warning" as const,
    message: "High CPU utilization detected",
    timestamp: new Date(Date.now() - 900000).toISOString(),
  },
  {
    id: "3",
    status: "error" as const,
    message: "Database connection timeout",
    timestamp: new Date(Date.now() - 1800000).toISOString(),
  },
];

function renderWithClient(ui: React.ReactElement) {
  const queryClient = new QueryClient();
  return render(
    <QueryClientProvider client={queryClient}>{ui}</QueryClientProvider>
  );
}

describe("StatusCards", () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  it("shows loading state initially", async () => {
    jest
      .spyOn(api, "fetchStatus")
      .mockImplementation(() => new Promise(() => {}));
    renderWithClient(<StatusCards />);
    expect(screen.getAllByRole("status").length).toBeGreaterThan(0);
  });

  it("shows error and retry button on fetch failure", async () => {
    jest.spyOn(api, "fetchStatus").mockRejectedValue(new Error("fail"));
    renderWithClient(<StatusCards />);
    await waitFor(() =>
      expect(screen.getByText(/failed to load/i)).toBeInTheDocument()
    );
    expect(screen.getByRole("button", { name: /retry/i })).toBeInTheDocument();
  });

  it("retries when retry button is clicked", async () => {
    const spy = jest
      .spyOn(api, "fetchStatus")
      .mockRejectedValueOnce(new Error("fail"))
      .mockResolvedValueOnce(mockStatuses);
    renderWithClient(<StatusCards />);
    await waitFor(() =>
      expect(screen.getByText(/failed to load/i)).toBeInTheDocument()
    );
    fireEvent.click(screen.getByRole("button", { name: /retry/i }));
    await waitFor(() =>
      expect(screen.getByText(/all systems operational/i)).toBeInTheDocument()
    );
    expect(spy).toHaveBeenCalledTimes(2);
  });

  it("renders all status cards on success", async () => {
    jest.spyOn(api, "fetchStatus").mockResolvedValue(mockStatuses);
    renderWithClient(<StatusCards />);
    for (const status of mockStatuses) {
      await waitFor(() =>
        expect(
          screen.getByText(new RegExp(status.message, "i"))
        ).toBeInTheDocument()
      );
    }
  });
});
