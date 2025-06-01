import { render, screen } from "@testing-library/react";
import Loading from "@/components/Loading";

describe("Loading", () => {
  it("renders loading spinner and text", () => {
    render(<Loading />);

    expect(screen.getByText(/loading/i)).toBeInTheDocument();
  });
});
