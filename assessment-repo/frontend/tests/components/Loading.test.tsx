import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import Loading, { LoadingCard } from "@/components/Loading";

describe("Loading", () => {
  it("renders loading spinner", () => {
    render(<Loading />);
    expect(screen.getByText("Loading data...")).toBeInTheDocument();
  });

  it("renders loading card", () => {
    render(<LoadingCard />);
    // Loading card should render without errors
    expect(document.querySelector(".animate-pulse")).toBeInTheDocument();
  });

  it("displays loading message", () => {
    render(<Loading />);
    expect(screen.getByText(/loading/i)).toBeInTheDocument();
  });
});
