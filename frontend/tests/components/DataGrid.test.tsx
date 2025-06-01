import { render, screen, fireEvent } from "@testing-library/react";
import DataGrid from "@/components/DataGrid";
import { formatTimestamp } from "@/lib/format-timestamp";

const mockData = [
  { timestamp: "2024-06-01T12:00:00Z", value: 42 },
  { timestamp: "2024-06-01T13:00:00Z", value: 99 },
];

describe("DataGrid", () => {
  it("renders data rows", () => {
    render(<DataGrid data={mockData} />);

    expect(screen.getByText(formatTimestamp("2024-06-01T12:00:00Z"))).toBeInTheDocument();
    expect(screen.getByText("42")).toBeInTheDocument();
    expect(screen.getByText(formatTimestamp("2024-06-01T13:00:00Z"))).toBeInTheDocument();
    expect(screen.getByText("99")).toBeInTheDocument();
  });

  it("filters data by search", () => {
    render(<DataGrid data={mockData} />);

    const input = screen.getByPlaceholderText(/search/i);
    fireEvent.change(input, { target: { value: "99" } });

    expect(screen.getByText("99")).toBeInTheDocument();
    expect(screen.queryByText("42")).not.toBeInTheDocument();
  });

  it("shows 'No data' when filtered out", () => {
    render(<DataGrid data={mockData} />);

    const input = screen.getByPlaceholderText(/search/i);
    fireEvent.change(input, { target: { value: "notfound" } });

    expect(screen.getByText(/No data/i)).toBeInTheDocument();
  });
});
