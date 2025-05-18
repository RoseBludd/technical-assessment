import React from "react";
import { render } from "@testing-library/react";
import DataGrid from "./DataGrid";

jest.mock("../../lib/ThemeContext", () => ({
  useTheme: () => ({ theme: "light", toggleTheme: jest.fn() }),
}));

jest.mock("../../lib/hooks", () => ({
  useDebounce: (val: any) => val,
}));

jest.mock("../../lib/fetch-utils", () => ({
  fetchWithRetry: (fn: any) => Promise.resolve([]),
}));

jest.mock("../../api/mock-data", () => ({
  fetchData: jest.fn().mockResolvedValue([]),
}));

describe("DataGrid Component", () => {
  test("renders without crashing", () => {
    const { container } = render(<DataGrid />);
    expect(container).toBeTruthy();
  });
});
