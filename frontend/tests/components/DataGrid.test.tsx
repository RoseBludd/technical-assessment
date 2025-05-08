import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import DataGrid from "../../components/DataGrid";

describe("DataGrid Component", () => {
  it("renders the data grid correctly", () => {
    render(<DataGrid />);
    expect(screen.getByText("Data Grid")).toBeInTheDocument();
  });

  it("allows sorting and filtering of data", () => {
    render(<DataGrid />);
    const filterButton = screen.getByRole("button", { name: /filter/i });
    fireEvent.click(filterButton);
    expect(screen.getByText("Filtered Results")).toBeInTheDocument();
  });
});
