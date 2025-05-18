import React from "react";
import { render } from "@testing-library/react";
import StatusCards from "./StatusCards";

jest.mock("../../lib/ThemeContext", () => ({
  useTheme: () => ({ theme: "light", toggleTheme: jest.fn() }),
}));

jest.mock("../../lib/fetch-utils", () => ({
  fetchWithRetry: (fn: any) => Promise.resolve([]),
}));

jest.mock("../../api/mock-data", () => ({
  fetchStatus: jest.fn().mockResolvedValue([]),
}));

describe("StatusCards Component", () => {
  test("renders without crashing", () => {
    const { container } = render(<StatusCards />);
    expect(container).toBeTruthy();
  });
});
