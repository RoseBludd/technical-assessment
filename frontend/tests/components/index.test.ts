import * as Components from "@/components";

describe("Components Barrel File (components/index.ts)", () => {
  it("should export AsyncDataGrid component", () => {
    expect(Components.AsyncDataGrid).toBeDefined();
  });

  it("should export AsyncMetricsChart component", () => {
    expect(Components.AsyncMetricsChart).toBeDefined();
  });

  it("should export DataGrid component", () => {
    expect(Components.DataGrid).toBeDefined();
  });

  it("should export ErrorBoundary component", () => {
    expect(Components.ErrorBoundary).toBeDefined();
  });

  it("should export Loading component", () => {
    expect(Components.Loading).toBeDefined();
  });

  it("should export MetricsChart component", () => {
    expect(Components.MetricsChart).toBeDefined();
  });

  it("should export StatusCards component", () => {
    expect(Components.StatusCards).toBeDefined();
  });

  it("should export ThemeToggle component", () => {
    expect(Components.ThemeToggle).toBeDefined();
  });
});
