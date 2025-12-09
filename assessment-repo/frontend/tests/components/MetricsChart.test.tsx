import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import MetricsChart from "@/components/MetricsChart";
import { TimeSeriesData } from "@/lib/types";

const mockChartData: TimeSeriesData[] = [
  { timestamp: "2024-01-01T00:00:00Z", value: 100 },
  { timestamp: "2024-01-01T01:00:00Z", value: 150 },
  { timestamp: "2024-01-01T02:00:00Z", value: 120 },
];

describe("MetricsChart", () => {
  it("renders chart with title", () => {
    render(<MetricsChart data={mockChartData} timeRange="day" />);
    expect(screen.getByText("Metrics Overview")).toBeInTheDocument();
  });

  it("displays custom title", () => {
    render(<MetricsChart data={mockChartData} timeRange="day" title="Custom Title" />);
    expect(screen.getByText("Custom Title")).toBeInTheDocument();
  });

  it("calculates and displays average value", () => {
    render(<MetricsChart data={mockChartData} timeRange="day" />);
    expect(screen.getByText("Average")).toBeInTheDocument();
    expect(screen.getByText("123")).toBeInTheDocument(); // (100 + 150 + 120) / 3 = 123
  });

  it("displays max and min values", () => {
    render(<MetricsChart data={mockChartData} timeRange="day" />);
    expect(screen.getByText("Maximum")).toBeInTheDocument();
    expect(screen.getByText("150")).toBeInTheDocument(); // max value
    expect(screen.getByText("Minimum")).toBeInTheDocument();
    expect(screen.getByText("100")).toBeInTheDocument(); // min value
  });

  it("handles empty data gracefully", () => {
    render(<MetricsChart data={[]} timeRange="day" />);
    expect(screen.getByText("Metrics Overview")).toBeInTheDocument();
    expect(screen.getByText("Average")).toBeInTheDocument();
    // Check that at least one "0" is present (could be Average or Maximum)
    const zeros = screen.getAllByText("0");
    expect(zeros.length).toBeGreaterThan(0);
  });
});


