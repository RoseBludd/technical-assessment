// tests/MetricsChart.test.tsx
import { render, screen, waitFor } from "@testing-library/react";
import MetricsChart from "components/MetricsChart";
import * as api from "api/mock-data";

jest.mock("api/mock-data");

// Mock Recharts ResponsiveContainer and chart components
jest.mock("recharts", () => {
  const Original = jest.requireActual("recharts");
  return {
    ...Original,
    ResponsiveContainer: ({ children }: any) => <div>{children}</div>,
    LineChart: ({ children }: any) => <div>{children}</div>,
    XAxis: () => <div>X Axis</div>,
    YAxis: () => <div>Y Axis</div>,
    Line: () => <div>Line</div>,
    CartesianGrid: () => <div>Grid</div>,
    Tooltip: () => <div>Tooltip</div>,
  };
});

describe("MetricsChart Component", () => {
  it("renders loading state initially and chart data after fetch", async () => {
    const mockData = [
      { timestamp: "2025-12-05T00:00:00.000Z", value: 42 },
      { timestamp: "2025-12-05T01:00:00.000Z", value: 55 },
    ];

    (api.fetchMetrics as jest.Mock).mockResolvedValue(mockData);

    render(
      <MetricsChart range="day" setRange={jest.fn()} />
    );

    // Loading appears first
    expect(screen.getByText(/loading chart/i)).toBeInTheDocument();

    // Wait for data to load
    await waitFor(() => {
      expect(screen.queryByText(/loading chart/i)).not.toBeInTheDocument();
      // Verify that chart wrapper is rendered
      expect(screen.getByText(/Metrics/i)).toBeInTheDocument();
    });
  });
});
