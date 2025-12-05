import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import MetricsChart from "./MetricsChart";
import type { TimeSeriesData } from "@/api/mock-data";

const mockData: TimeSeriesData[] = [
  { timestamp: "2024-01-01T00:00:00Z", value: 100 },
  { timestamp: "2024-01-01T01:00:00Z", value: 150 },
];

describe("MetricsChart", () => {
  const mockOnTimeRangeChange = jest.fn();

  beforeEach(() => {
    mockOnTimeRangeChange.mockClear();
  });

  it("renders chart with data", () => {
    render(
      <MetricsChart
        data={mockData}
        timeRange="day"
        onTimeRangeChange={mockOnTimeRangeChange}
      />
    );
    expect(screen.getByText("Metrics")).toBeInTheDocument();
  });

  it("renders time range buttons", () => {
    render(
      <MetricsChart
        data={mockData}
        timeRange="day"
        onTimeRangeChange={mockOnTimeRangeChange}
      />
    );
    expect(screen.getByText("Hour")).toBeInTheDocument();
    expect(screen.getByText("Day")).toBeInTheDocument();
    expect(screen.getByText("Week")).toBeInTheDocument();
  });

  it("calls onTimeRangeChange when button is clicked", () => {
    render(
      <MetricsChart
        data={mockData}
        timeRange="day"
        onTimeRangeChange={mockOnTimeRangeChange}
      />
    );

    const weekButton = screen.getByText("Week");
    fireEvent.click(weekButton);

    expect(mockOnTimeRangeChange).toHaveBeenCalledWith("week");
  });
});
