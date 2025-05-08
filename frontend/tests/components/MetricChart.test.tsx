import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import MetricsChart from "../../components/MetricsChart";

describe("MetricsChart Component", () => {
  it("renders the metrics chart correctly", () => {
    render(<MetricsChart />);
    expect(screen.getByText("Metrics Chart")).toBeInTheDocument();
  });

  it("handles data interaction correctly", () => {
    render(<MetricsChart />);
    const button = screen.getByRole("button", { name: /view details/i });
    fireEvent.click(button);
    expect(screen.getByText("Metrics Details")).toBeInTheDocument();
  });
});
