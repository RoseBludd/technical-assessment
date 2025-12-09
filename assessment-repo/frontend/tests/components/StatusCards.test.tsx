import { render, screen } from "@testing-library/react";
import StatusCards, { StatusList } from "@/components/StatusCards";
import { StatusUpdate } from "@/lib/types";

const mockStatuses: StatusUpdate[] = [
  {
    id: "1",
    status: "healthy",
    message: "All systems operational",
    timestamp: new Date().toISOString(),
  },
  {
    id: "2",
    status: "warning",
    message: "High CPU utilization",
    timestamp: new Date().toISOString(),
  },
  {
    id: "3",
    status: "error",
    message: "Database connection timeout",
    timestamp: new Date().toISOString(),
  },
];

describe("StatusCards", () => {
  it("renders status cards with correct counts", () => {
    render(<StatusCards statuses={mockStatuses} />);
    // There should be 3 cards, each with count "1"
    const countElements = screen.getAllByText("1");
    expect(countElements.length).toBe(3); // One for each status type (healthy, warning, error)
    // Verify the labels are present
    expect(screen.getByText("Healthy")).toBeInTheDocument();
    expect(screen.getByText("Warnings")).toBeInTheDocument();
    expect(screen.getByText("Errors")).toBeInTheDocument();
  });

  it("displays all status labels", () => {
    render(<StatusCards statuses={mockStatuses} />);
    expect(screen.getByText("Healthy")).toBeInTheDocument();
    expect(screen.getByText("Warnings")).toBeInTheDocument();
    expect(screen.getByText("Errors")).toBeInTheDocument();
  });
});

describe("StatusList", () => {
  it("renders status list with all items", () => {
    render(<StatusList statuses={mockStatuses} />);
    expect(screen.getByText("All systems operational")).toBeInTheDocument();
    expect(screen.getByText("High CPU utilization")).toBeInTheDocument();
    expect(screen.getByText("Database connection timeout")).toBeInTheDocument();
  });

  it("displays status badges", () => {
    render(<StatusList statuses={mockStatuses} />);
    expect(screen.getByText("healthy")).toBeInTheDocument();
    expect(screen.getByText("warning")).toBeInTheDocument();
    expect(screen.getByText("error")).toBeInTheDocument();
  });

  it("displays pagination when more than 10 items", () => {
    const largeStatuses = Array.from({ length: 15 }, (_, i) => ({
      id: String(i + 1),
      status: (i % 3 === 0 ? "healthy" : i % 3 === 1 ? "warning" : "error") as "healthy" | "warning" | "error",
      message: `Status message ${i + 1}`,
      timestamp: new Date(Date.now() - i * 60000).toISOString(),
    }));
    render(<StatusList statuses={largeStatuses} />);
    expect(screen.getByText(/Showing/i)).toBeInTheDocument();
  });

  it("shows only 10 items per page", () => {
    const largeStatuses = Array.from({ length: 15 }, (_, i) => ({
      id: String(i + 1),
      status: "healthy" as const,
      message: `Status message ${i + 1}`,
      timestamp: new Date(Date.now() - i * 60000).toISOString(),
    }));
    render(<StatusList statuses={largeStatuses} />);
    expect(screen.getByText("Status message 1")).toBeInTheDocument();
    expect(screen.getByText("Status message 10")).toBeInTheDocument();
    expect(screen.queryByText("Status message 11")).not.toBeInTheDocument();
  });
});
