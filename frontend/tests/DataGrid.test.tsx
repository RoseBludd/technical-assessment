import { render, screen, waitFor } from "@testing-library/react";
import DataGrid from "components/DataGrid";
import * as api from "api/mock-data";

// Mock the API module
jest.mock("api/mock-data");

describe("DataGrid Component", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("renders table headers correctly", async () => {
    (api.fetchMetrics as jest.Mock).mockResolvedValue([]);
    const mockSetRange = jest.fn();

    render(<DataGrid range="day" setRange={mockSetRange} />);

    // Headers render immediately
    expect(screen.getByText("Timestamp")).toBeInTheDocument();
    expect(screen.getByText("Value")).toBeInTheDocument();

    // Wait for async state updates to finish
    await waitFor(() => {
      expect(api.fetchMetrics).toHaveBeenCalledWith("day");
    });
  });

  it("renders rows returned from fetchMetrics", async () => {
    const mockData = [
      { timestamp: "2025-12-05T00:00:00.000Z", value: 42 },
      { timestamp: "2025-12-05T01:00:00.000Z", value: 55 },
    ];
    (api.fetchMetrics as jest.Mock).mockResolvedValue(mockData);
    const mockSetRange = jest.fn();

    render(<DataGrid range="day" setRange={mockSetRange} />);

    // Wrap in waitFor to ensure act() is applied
    await waitFor(() => {
      for (const row of mockData) {
        expect(screen.getByText(row.timestamp)).toBeInTheDocument();
        expect(screen.getByText(row.value.toString())).toBeInTheDocument();
      }
    });
  });
});
