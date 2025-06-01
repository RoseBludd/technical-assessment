import { render } from "@testing-library/react";
import Layout from "@/app/layout";

describe("Layout", () => {
  it("renders children", () => {
    render(
      <Layout>
        <div>Child</div>
      </Layout>
    );
  });
});
