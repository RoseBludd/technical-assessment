import React from "react";
import { render } from "@testing-library/react";
import DataGrid from "./DataGrid";

jest.mock("../../lib/ThemeContext", () => ({
  useTheme: () => ({ theme: "light" }),
}));

jest.mock("../../hooks/debounce", () => ({
  useDebounce: (val: any) => val,
}));

jest.mock("../../hooks/fetch-utils", () => ({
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
