import { PropsWithChildren } from "react";
import { render, screen, act } from "@testing-library/react";
import DashboardPage from "@/app/dashboard/page";
import * as Components from "@/components";

// Mock components used in the DashboardPage
jest.mock("@/components", () => ({
  __esModule: true,
  StatusCards: jest.fn(() => <div>StatusCards Default Mock</div>),
  AsyncMetricsChart: jest.fn(() => <div>AsyncMetricsChart Default Mock</div>),
  AsyncDataGrid: jest.fn(() => <div>AsyncDataGrid Default Mock</div>),
  ThemeToggle: jest.fn(() => <div>ThemeToggle Mock</div>),
  ErrorBoundary: jest.fn(({ children }: PropsWithChildren) => <>{children}</>),
  Loading: jest.fn(() => <div>Loading Mock</div>),
}));

describe("DashboardPage", () => {
  const MockedErrorBoundary = Components.ErrorBoundary as jest.Mock;

  beforeEach(() => {
    MockedErrorBoundary.mockImplementation(({ children }: PropsWithChildren) => <>{children}</>);
  });

  it("renders ThemeToggle and ensures ErrorBoundary is used", () => {
    render(<DashboardPage />);

    expect(screen.getByText("ThemeToggle Mock")).toBeInTheDocument();
    expect(MockedErrorBoundary).toHaveBeenCalled();
  });
});
