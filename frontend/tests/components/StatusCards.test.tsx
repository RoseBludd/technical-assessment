import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import StatusCards from "../../components/StatusCards";

describe("StatusCards Component", () => {
  it("renders the status cards correctly", () => {
    render(<StatusCards />);
    expect(screen.getByText("System Status")).toBeInTheDocument();
  });

  it("displays status information correctly", () => {
    render(<StatusCards />);
    const statusCard = screen.getByTestId("status-card");
    expect(statusCard).toBeInTheDocument();
    expect(screen.getByText("Online")).toBeInTheDocument();
  });
});
