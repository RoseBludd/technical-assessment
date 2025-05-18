import React from "react";
import { render } from "@testing-library/react";
import MetricsChart from "./MetricsChart";

jest.mock("../../lib/ThemeContext", () => ({
  useTheme: () => ({ theme: "light", toggleTheme: jest.fn() }),
}));

jest.mock("../../lib/fetch-utils", () => ({
  fetchWithRetry: (fn: any) => Promise.resolve([]),
}));

jest.mock("../../api/mock-data", () => ({
  fetchMetrics: jest.fn().mockResolvedValue([]),
}));

describe("MetricsChart Component", () => {
  test("renders without crashing", () => {
    const { container } = render(<MetricsChart />);
    expect(container).toBeTruthy();
  });
});
