import React from "react";
import { render } from "@testing-library/react";
import Example from "./Example";

describe("Example Component", () => {
  test("renders without crashing", () => {
    const { container } = render(<Example />);
    expect(container).toBeTruthy();
  });
});
