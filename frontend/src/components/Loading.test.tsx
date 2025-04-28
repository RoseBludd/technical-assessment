import "@testing-library/jest-dom";
import { render } from "@testing-library/react";
import Loading from "./Loading";

describe("Loading Component", () => {
  it("renders without crashing", () => {
    const { container } = render(<Loading />);
    const loadingElement = container.firstChild;
    expect(loadingElement).toBeInTheDocument();
  });

  it("applies default classes", () => {
    const { container } = render(<Loading />);
    const loadingElement = container.firstChild;
    expect(loadingElement).toHaveClass(
      "h-4",
      "w-4",
      "border-b-2",
      "rounded-full",
      "animate-spin"
    );
  });

  it("accepts and applies custom className", () => {
    const customClass = "custom-test-class";
    const { container } = render(<Loading className={customClass} />);
    const loadingElement = container.firstChild;
    expect(loadingElement).toHaveClass(customClass);
    expect(loadingElement).toHaveClass(
      "h-4",
      "w-4",
      "border-b-2",
      "rounded-full",
      "animate-spin"
    );
  });
});
