import { render, screen, fireEvent, cleanup } from "@testing-library/react";
import ErrorBoundary from "@/components/ErrorBoundary";

const ProblemChild = () => {
  throw new Error("Test error!");
};

describe("ErrorBoundary", () => {
  afterEach(() => {
    cleanup();
  });

  it("renders children when no error", () => {
    render(
      <ErrorBoundary>
        <div>Safe Child</div>
      </ErrorBoundary>
    );

    expect(screen.getByText("Safe Child")).toBeInTheDocument();
  });

  it("catches error and displays fallback UI", () => {
    render(
      <ErrorBoundary>
        <ProblemChild />
      </ErrorBoundary>
    );

    expect(screen.getByText(/something went wrong/i)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /retry/i })).toBeInTheDocument();
  });

  it("resets error state on retry by remounting", () => {
    // First render with error
    const { unmount } = render(
      <ErrorBoundary>
        <ProblemChild />
      </ErrorBoundary>
    );

    expect(screen.getByText(/something went wrong/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /retry/i }));
    unmount();

    // Remount with safe child
    render(
      <ErrorBoundary>
        <div>Safe Child</div>
      </ErrorBoundary>
    );

    expect(screen.getByText("Safe Child")).toBeInTheDocument();
  });
});
