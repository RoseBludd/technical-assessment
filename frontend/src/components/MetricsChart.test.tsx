import { Metric, TimeRange } from "@/lib/definitions";
import { render, screen } from "@testing-library/react";
import { format } from "date-fns";
import MetricsChart from "./MetricsChart";

// Mock recharts components
jest.mock("recharts", () => ({
  Bar: ({ dataKey, fill, radius }: any) => (
    <div
      data-testid="mock-bar"
      data-datakey={dataKey}
      data-fill={fill}
      data-radius={radius}
    />
  ),
  BarChart: ({ children, data, accessibilityLayer }: any) => (
    <div data-testid="mock-bar-chart" data-accessibility={accessibilityLayer}>
      <div data-testid="mock-chart-data">{JSON.stringify(data)}</div>
      {children}
    </div>
  ),
  LineChart: ({ children, data, accessibilityLayer }: any) => (
    <div data-testid="mock-line-chart" data-accessibility={accessibilityLayer}>
      <div data-testid="mock-chart-data">{JSON.stringify(data)}</div>
      {children}
    </div>
  ),
  Line: ({ dataKey, type, stroke, strokeWidth, dot }: any) => (
    <div
      data-testid="mock-line"
      data-datakey={dataKey}
      data-type={type}
      data-stroke={stroke}
      data-strokewidth={strokeWidth}
      data-dot={dot}
    />
  ),
  CartesianGrid: ({ vertical }: any) => (
    <div data-testid="mock-grid" data-vertical={vertical} />
  ),
  XAxis: ({ dataKey, tickFormatter, tickLine, tickMargin, axisLine, minTickGap }: any) => (
    <div
      data-testid="mock-xaxis"
      data-datakey={dataKey}
      data-tickline={tickLine}
      data-tickmargin={tickMargin}
      data-axisline={axisLine}
      data-mintickgap={minTickGap}
    >
      {tickFormatter && tickFormatter("2025-04-29T09:20:11.000Z")}
    </div>
  ),
}));

// Mock custom chart components
jest.mock("@/components/ui/chart", () => ({
  ChartContainer: ({ children, className }: any) => (
    <div data-testid="mock-chart-container" className={className}>
      {children}
    </div>
  ),
  ChartTooltip: ({ content }: any) => (
    <div data-testid="mock-chart-tooltip">{content}</div>
  ),
  ChartTooltipContent: ({ labelFormatter }: any) => (
    <div data-testid="mock-tooltip-content">
      {labelFormatter && labelFormatter("2025-04-29T09:20:11.000Z")}
    </div>
  ),
}));

// Mock select component
jest.mock("@/components/ui/select", () => ({
  Select: ({ children, defaultValue, onValueChange }: any) => (
    <div data-testid="mock-select" data-default-value={defaultValue}>
      {children}
    </div>
  ),
  SelectTrigger: ({ children, className }: any) => (
    <div data-testid="mock-select-trigger" className={className}>
      {children}
    </div>
  ),
  SelectValue: ({ placeholder }: any) => (
    <div data-testid="mock-select-value" data-placeholder={placeholder} />
  ),
  SelectContent: ({ children }: any) => (
    <div data-testid="mock-select-content">{children}</div>
  ),
  SelectItem: ({ children, value }: any) => (
    <div data-testid="mock-select-item" data-value={value}>
      {children}
    </div>
  ),
}));

describe("MetricsChart", () => {
  const mockData: Metric[] = [
    {
      timestamp: "2025-04-29T09:20:11.000Z",
      value: 42,
    },
    {
      timestamp: "2025-04-29T10:20:11.000Z",
      value: 55,
    },
  ];

  const mockTimeRange: TimeRange = "day";

  it("renders the chart container with correct classes", () => {
    render(<MetricsChart data={mockData} timeRange={mockTimeRange} />);
    const container = screen.getByText(`Metrics - ${mockTimeRange}`).parentElement?.parentElement;
    expect(container).toHaveClass(
      "min-h-[200px]",
      "w-full",
      "border",
      "border-muted",
      "p-4",
      "flex",
      "flex-col",
      "gap-4"
    );
  });

  it("renders chart type selector with correct default value", () => {
    render(<MetricsChart data={mockData} timeRange={mockTimeRange} />);
    const select = screen.getByTestId("mock-select");
    expect(select).toHaveAttribute("data-default-value", "line");
  });

  it("renders LineChart by default with accessibility layer", () => {
    render(<MetricsChart data={mockData} timeRange={mockTimeRange} />);
    const chart = screen.getByTestId("mock-line-chart");
    expect(chart).toHaveAttribute("data-accessibility", "true");
  });

  it("renders Line with correct properties", () => {
    render(<MetricsChart data={mockData} timeRange={mockTimeRange} />);
    const line = screen.getByTestId("mock-line");
    expect(line).toHaveAttribute("data-datakey", "value");
    expect(line).toHaveAttribute("data-type", "monotone");
    expect(line).toHaveAttribute("data-stroke", "var(--color-primary)");
    expect(line).toHaveAttribute("data-strokewidth", "2");
    expect(line).toHaveAttribute("data-dot", "false");
  });

  it("formats X-axis dates correctly", () => {
    render(<MetricsChart data={mockData} timeRange={mockTimeRange} />);
    const xaxis = screen.getByTestId("mock-xaxis");
    const expectedDate = format(new Date("2025-04-29T09:20:11.000Z"), "MMM dd");
    expect(xaxis).toHaveTextContent(expectedDate);
    expect(xaxis).toHaveAttribute("data-tickline", "false");
    expect(xaxis).toHaveAttribute("data-axisline", "false");
    expect(xaxis).toHaveAttribute("data-tickmargin", "8");
    expect(xaxis).toHaveAttribute("data-mintickgap", "32");
  });

  it("formats tooltip dates correctly", () => {
    render(<MetricsChart data={mockData} timeRange={mockTimeRange} />);
    const tooltipContent = screen.getByTestId("mock-tooltip-content");
    const expectedDate = format(new Date("2025-04-29T09:20:11.000Z"), "Pp");
    expect(tooltipContent).toHaveTextContent(expectedDate);
  });

  it("passes correct data to chart", () => {
    render(<MetricsChart data={mockData} timeRange={mockTimeRange} />);
    const chartData = screen.getByTestId("mock-chart-data");
    expect(JSON.parse(chartData.textContent || "")).toEqual(mockData);
  });

  it("renders CartesianGrid with correct properties", () => {
    render(<MetricsChart data={mockData} timeRange={mockTimeRange} />);
    const grid = screen.getByTestId("mock-grid");
    expect(grid).toHaveAttribute("data-vertical", "false");
  });
});
