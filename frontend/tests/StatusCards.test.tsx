import { render, screen, waitFor } from "@testing-library/react";
import StatusCards from "components/StatusCards";
import * as api from "api/mock-data";

// Mock the API module
jest.mock("api/mock-data");

describe("StatusCards Component", () => {
  it("renders status cards after fetching data", async () => {
    const mockStatus = [
      {
        id: "1",
        status: "healthy",
        message: "All systems operational",
        timestamp: new Date("2025-12-05T12:00:00Z").toISOString(),
      },
      {
        id: "2",
        status: "warning",
        message: "High CPU usage",
        timestamp: new Date("2025-12-05T12:05:00Z").toISOString(),
      },
      {
        id: "3",
        status: "error",
        message: "Database timeout",
        timestamp: new Date("2025-12-05T12:10:00Z").toISOString(),
      },
    ];

    // Mock fetchStatus to return mockStatus
    (api.fetchStatus as jest.Mock).mockResolvedValue(mockStatus);

    render(<StatusCards />);

    // Wait for async content to appear
    await waitFor(() => {
      // Check each status type and its message
      expect(screen.getByText(/healthy/i)).toBeInTheDocument();
      expect(screen.getByText(/All systems operational/i)).toBeInTheDocument();

      expect(screen.getByText(/warning/i)).toBeInTheDocument();
      expect(screen.getByText(/High CPU usage/i)).toBeInTheDocument();

      expect(screen.getByText(/error/i)).toBeInTheDocument();
      expect(screen.getByText(/Database timeout/i)).toBeInTheDocument();
    });
  });
});
