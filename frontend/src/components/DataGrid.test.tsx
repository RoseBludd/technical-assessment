import type { Metric } from "@/lib/definitions";
import { render, screen } from "@testing-library/react";
import { format } from "date-fns";
import DataGrid from "./DataGrid";

describe("DataGrid", () => {
  const mockData: Metric[] = [
    {
      timestamp: "2025-04-29T09:20:11.000Z",
      value: 42,
    },
    {
      timestamp: "2025-04-29T10:20:11.000Z",
      value: 55,
    },
  ];

  it("renders the table with correct headers", () => {
    render(<DataGrid data={mockData} />);
    expect(
      screen.getByRole("columnheader", { name: /datetime/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("columnheader", { name: /value/i })
    ).toBeInTheDocument();
  });

  it("renders the data correctly", () => {
    render(<DataGrid data={mockData} />);
    
    // Check first row
    const firstTimestamp = format(new Date(mockData[0].timestamp), "Pp");
    expect(screen.getByText(firstTimestamp)).toBeInTheDocument();
    expect(screen.getByText("42")).toBeInTheDocument();

    // Check second row
    const secondTimestamp = format(new Date(mockData[1].timestamp), "Pp");
    expect(screen.getByText(secondTimestamp)).toBeInTheDocument();
    expect(screen.getByText("55")).toBeInTheDocument();
  });

  it("renders with empty data", () => {
    render(<DataGrid data={[]} />);
    expect(
      screen.getByText("A list of your recent metrics.")
    ).toBeInTheDocument();
  });
});
