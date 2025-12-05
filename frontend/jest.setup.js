require("@testing-library/jest-dom");

// Mock window.matchMedia for theme detection
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: jest.fn().mockImplementation(query => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: jest.fn(),
    removeListener: jest.fn(),
    addEventListener: jest.fn(),
    removeEventListener: jest.fn(),
    dispatchEvent: jest.fn(),
  })),
});

// Mock Next.js 14 App Router
jest.mock("next/navigation", () => ({
  useRouter() {
    return {
      push: jest.fn(),
      replace: jest.fn(),
      refresh: jest.fn(),
      back: jest.fn(),
      forward: jest.fn(),
      prefetch: jest.fn(),
    };
  },
  usePathname() {
    return "/";
  },
  useSearchParams() {
    return new URLSearchParams();
  },
}));

// Mock recharts
jest.mock("recharts", () => {
  const React = require("react");
  return {
    ResponsiveContainer: ({ children }) =>
      React.createElement("div", { "data-testid": "responsive-container" }, children),
    LineChart: ({ children }) =>
      React.createElement("div", { "data-testid": "line-chart" }, children),
    Line: () => React.createElement("div", { "data-testid": "line" }),
    XAxis: () => React.createElement("div", { "data-testid": "x-axis" }),
    YAxis: () => React.createElement("div", { "data-testid": "y-axis" }),
    CartesianGrid: () => React.createElement("div", { "data-testid": "cartesian-grid" }),
    Tooltip: () => React.createElement("div", { "data-testid": "tooltip" }),
  };
});
