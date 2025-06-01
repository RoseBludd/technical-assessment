import { render, screen } from "@testing-library/react";
import MetricsChart, { CustomTooltip } from "@/components/MetricsChart";
import * as performanceLib from "@/lib/performance";

// Mock formatTimestamp functions
jest.mock("@/lib/format-timestamp", () => ({
  __esModule: true,
  formatTimestamp: jest.fn((timestamp) => new Date(timestamp).toLocaleTimeString()),
}));

const mockData = [
  { timestamp: "2024-06-01T12:00:00Z", value: 42 },
  { timestamp: "2024-06-01T13:00:00Z", value: 99 },
];

describe("MetricsChart", () => {
  it("renders chart title", () => {
    render(<MetricsChart data={mockData} />);

    expect(screen.getByText(/Metrics Chart/i)).toBeInTheDocument();
  });

  it("renders chart with data and calls performance markers", () => {
    const markPerformanceSpy = jest.spyOn(performanceLib, "markPerformance");
    const measurePerformanceSpy = jest.spyOn(performanceLib, "measurePerformance");

    render(<MetricsChart data={mockData} />);

    expect(markPerformanceSpy).toHaveBeenCalledWith("metrics-chart-render-start");
    expect(measurePerformanceSpy).toHaveBeenCalledWith(
      "metrics-chart-render",
      "metrics-chart-render-start",
      "metrics-chart-render-end"
    );

    markPerformanceSpy.mockRestore();
    measurePerformanceSpy.mockRestore();
  });
});

describe("CustomTooltip", () => {
  const mockTooltipPropsBase = {
    payload: [
      {
        name: "Metric A",
        value: 100,
        color: "#ff0000",
        dataKey: "value",
        payload: { timestamp: "2024-06-01T12:00:00Z", value: 100 },
      },
      {
        name: "Metric B",
        value: 200,
        color: "#00ff00",
        dataKey: "value",
        payload: { timestamp: "2024-06-01T12:00:00Z", value: 200 },
      },
    ],
    label: "2024-06-01T12:00:00Z",
  };

  let originalGetAttribute: typeof document.documentElement.getAttribute;

  beforeEach(() => {
    originalGetAttribute = document.documentElement.getAttribute;
  });

  afterEach(() => {
    document.documentElement.getAttribute = originalGetAttribute;
    jest.clearAllMocks();
  });

  it("renders tooltip content when active and payload is present", () => {
    document.documentElement.getAttribute = jest.fn().mockReturnValue("light");
    const { getByText } = render(<CustomTooltip {...mockTooltipPropsBase} active />);

    expect(getByText("Metric A:")).toBeInTheDocument();
    expect(getByText("100")).toBeInTheDocument();
    expect(getByText("Metric B:")).toBeInTheDocument();
    expect(getByText("200")).toBeInTheDocument();
    expect(getByText(new Date(mockTooltipPropsBase.label).toLocaleTimeString())).toBeInTheDocument();
  });

  it("returns null if not active", () => {
    const { container } = render(<CustomTooltip {...mockTooltipPropsBase} active={false} />);

    expect(container.firstChild).toBeNull();
  });

  it("returns null if payload is empty", () => {
    const { container } = render(<CustomTooltip {...mockTooltipPropsBase} active payload={[]} />);

    expect(container.firstChild).toBeNull();
  });

  it("applies dark theme styles", () => {
    document.documentElement.getAttribute = jest.fn().mockReturnValue("dark");
    const { getByText } = render(<CustomTooltip {...mockTooltipPropsBase} active={true} />);
    const tooltipDiv = getByText(new Date(mockTooltipPropsBase.label).toLocaleTimeString()).parentElement;

    expect(tooltipDiv).toHaveClass("bg-gray-800", "text-gray-100", "border-gray-700");
  });

  it("applies light theme styles", () => {
    document.documentElement.getAttribute = jest.fn().mockReturnValue("light");
    const { getByText } = render(<CustomTooltip {...mockTooltipPropsBase} active={true} />);
    const tooltipDiv = getByText(new Date(mockTooltipPropsBase.label).toLocaleTimeString()).parentElement;

    expect(tooltipDiv).toHaveClass("bg-white", "text-gray-900", "border-gray-200");
  });
});
