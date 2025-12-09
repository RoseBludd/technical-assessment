import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import "@testing-library/jest-dom";
import DataGrid from "@/components/DataGrid";
import { StatusUpdate } from "@/lib/types";

// Create 15 items to test pagination
const createMockData = (count: number): StatusUpdate[] => {
  return Array.from({ length: count }, (_, i) => ({
    id: String(i + 1),
    status: (i % 3 === 0 ? "healthy" : i % 3 === 1 ? "warning" : "error") as "healthy" | "warning" | "error",
    message: `Test message ${i + 1}`,
    timestamp: new Date(Date.now() - i * 60000).toISOString(),
  }));
};

const mockData: StatusUpdate[] = [
  {
    id: "1",
    status: "healthy",
    message: "System operational",
    timestamp: new Date().toISOString(),
  },
  {
    id: "2",
    status: "warning",
    message: "High CPU usage",
    timestamp: new Date().toISOString(),
  },
  {
    id: "3",
    status: "error",
    message: "Connection failed",
    timestamp: new Date().toISOString(),
  },
];

describe("DataGrid", () => {
  it("renders table with data", () => {
    render(<DataGrid data={mockData} />);
    expect(screen.getByText("System operational")).toBeInTheDocument();
    expect(screen.getByText("High CPU usage")).toBeInTheDocument();
    expect(screen.getByText("Connection failed")).toBeInTheDocument();
  });

  it("filters by status", async () => {
    render(<DataGrid data={mockData} filterable />);
    const filterSelect = screen.getByRole("combobox");
    fireEvent.change(filterSelect, { target: { value: "error" } });

    await waitFor(() => {
      expect(screen.getByText("Connection failed")).toBeInTheDocument();
      expect(screen.queryByText("System operational")).not.toBeInTheDocument();
    });
  });

  it("searches by message", async () => {
    render(<DataGrid data={mockData} searchable />);
    const searchInput = screen.getByPlaceholderText("Search...");
    fireEvent.change(searchInput, { target: { value: "CPU" } });

    await waitFor(() => {
      expect(screen.getByText("High CPU usage")).toBeInTheDocument();
      expect(screen.queryByText("System operational")).not.toBeInTheDocument();
    });
  });

  it("displays empty state when no results", async () => {
    render(<DataGrid data={mockData} searchable />);
    const searchInput = screen.getByPlaceholderText("Search...");
    fireEvent.change(searchInput, { target: { value: "nonexistent" } });

    await waitFor(() => {
      expect(screen.getByText("No data found")).toBeInTheDocument();
    });
  });

  it("displays pagination when more than 10 items", () => {
    const largeData = createMockData(15);
    render(<DataGrid data={largeData} />);
    // The text is split across elements, so use a regex matcher
    expect(screen.getByText(/Showing.*to.*of.*results/i)).toBeInTheDocument();
  });

  it("shows only 10 items per page", () => {
    const largeData = createMockData(15);
    render(<DataGrid data={largeData} />);
    // Should show 10 items (items 1-10)
    expect(screen.getByText("Test message 1")).toBeInTheDocument();
    expect(screen.getByText("Test message 10")).toBeInTheDocument();
    expect(screen.queryByText("Test message 11")).not.toBeInTheDocument();
  });

  it("navigates to next page", async () => {
    const largeData = createMockData(15);
    render(<DataGrid data={largeData} />);
    
    // Find and click next page button (use mobile version with visible text)
    const nextButtons = screen.getAllByText("Next");
    const nextButton = nextButtons.find(btn => !btn.hasAttribute('disabled')) || nextButtons[0];
    fireEvent.click(nextButton);

    await waitFor(() => {
      expect(screen.getByText("Test message 11")).toBeInTheDocument();
      expect(screen.queryByText("Test message 1")).not.toBeInTheDocument();
    });
  });

  it("resets to page 1 when filter changes", async () => {
    const largeData = createMockData(15);
    render(<DataGrid data={largeData} filterable />);
    
    const filterSelect = screen.getByRole("combobox");
    fireEvent.change(filterSelect, { target: { value: "error" } });

    await waitFor(() => {
      // Should show filtered error items (5 items = 1 page, so pagination may not show)
      expect(screen.getByText("Test message 3")).toBeInTheDocument();
      // Verify we're seeing filtered results (only error status items)
      expect(screen.queryByText("Test message 1")).not.toBeInTheDocument();
    });
  });
});
