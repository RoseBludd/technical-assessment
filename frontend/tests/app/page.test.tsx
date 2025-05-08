import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import Dashboard from "../../app/page";

describe("Dashboard Page", () => {
  it("renders the dashboard page correctly", () => {
    render(<Dashboard />);
    expect(screen.getByText("Dashboard")).toBeInTheDocument();
  });

  it("displays dashboard components properly", () => {
    render(<Dashboard />);
    expect(screen.getByTestId("metrics-section")).toBeInTheDocument();
    expect(screen.getByTestId("status-section")).toBeInTheDocument();
  });
});
