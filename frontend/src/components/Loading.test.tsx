import React from "react";
import { render } from "@testing-library/react";
import Loading from "./Loading";

describe("Loading", () => {
  it("renders loading spinner", () => {
    const { container } = render(<Loading />);
    const spinner = container.querySelector(".animate-spin");
    expect(spinner).not.toBeNull();
    expect(spinner?.className).toContain("animate-spin");
  });
});
