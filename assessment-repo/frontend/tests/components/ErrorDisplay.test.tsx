import { render, screen, fireEvent } from "@testing-library/react";
import ErrorDisplay from "@/components/ErrorDisplay";

describe("ErrorDisplay", () => {
  it("renders error message", () => {
    const error = new Error("Test error message");
    render(<ErrorDisplay error={error} />);
    expect(screen.getByText("Test error message")).toBeInTheDocument();
  });

  it("renders string error", () => {
    render(<ErrorDisplay error="String error" />);
    expect(screen.getByText("String error")).toBeInTheDocument();
  });

  it("calls onRetry when retry button is clicked", () => {
    const onRetry = jest.fn();
    render(<ErrorDisplay error="Test error" onRetry={onRetry} />);
    const retryButton = screen.getByText("Retry");
    fireEvent.click(retryButton);
    expect(onRetry).toHaveBeenCalledTimes(1);
  });

  it("does not show retry button when onRetry is not provided", () => {
    render(<ErrorDisplay error="Test error" />);
    expect(screen.queryByText("Retry")).not.toBeInTheDocument();
  });
});
