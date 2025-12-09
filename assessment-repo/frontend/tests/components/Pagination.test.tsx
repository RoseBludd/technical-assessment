import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import Pagination from "@/components/Pagination";

describe("Pagination", () => {
  const mockOnPageChange = jest.fn();

  beforeEach(() => {
    mockOnPageChange.mockClear();
  });

  it("does not render when only one page", () => {
    const { container } = render(
      <Pagination
        currentPage={1}
        totalPages={1}
        onPageChange={mockOnPageChange}
        itemsPerPage={10}
        totalItems={5}
      />
    );
    expect(container.firstChild).toBeNull();
  });

  it("renders pagination controls when multiple pages", () => {
    render(
      <Pagination
        currentPage={1}
        totalPages={3}
        onPageChange={mockOnPageChange}
        itemsPerPage={10}
        totalItems={25}
      />
    );
    // Text is split across elements, so use a text matcher function
    // Use getAllByText since there may be multiple matches
    const elements = screen.getAllByText((content, element) => {
      const text = element?.textContent || "";
      return text.includes("Showing") && text.includes("results") && text.includes("1") && text.includes("10");
    });
    expect(elements.length).toBeGreaterThan(0);
    expect(elements[0]).toBeInTheDocument();
  });

  it("displays correct item range", () => {
    render(
      <Pagination
        currentPage={2}
        totalPages={3}
        onPageChange={mockOnPageChange}
        itemsPerPage={10}
        totalItems={25}
      />
    );
    // Text is split across elements, so use a text matcher function
    // Use getAllByText since there may be multiple matches
    const elements = screen.getAllByText((content, element) => {
      const text = element?.textContent || "";
      return text.includes("Showing") && 
             text.includes("11") && 
             text.includes("20") && 
             text.includes("25") && 
             text.includes("results");
    });
    expect(elements.length).toBeGreaterThan(0);
    expect(elements[0]).toBeInTheDocument();
  });

  it("calls onPageChange when next button is clicked", () => {
    render(
      <Pagination
        currentPage={1}
        totalPages={3}
        onPageChange={mockOnPageChange}
        itemsPerPage={10}
        totalItems={25}
      />
    );
    
    // Use mobile version button (has visible text "Next")
    const nextButtons = screen.getAllByText("Next");
    const nextButton = nextButtons.find(btn => !btn.hasAttribute('disabled')) || nextButtons[0];
    fireEvent.click(nextButton);
    expect(mockOnPageChange).toHaveBeenCalledWith(2);
  });

  it("calls onPageChange when previous button is clicked", () => {
    render(
      <Pagination
        currentPage={2}
        totalPages={3}
        onPageChange={mockOnPageChange}
        itemsPerPage={10}
        totalItems={25}
      />
    );
    
    // Use mobile version button (has visible text "Previous")
    const prevButtons = screen.getAllByText("Previous");
    const prevButton = prevButtons.find(btn => !btn.hasAttribute('disabled')) || prevButtons[0];
    fireEvent.click(prevButton);
    expect(mockOnPageChange).toHaveBeenCalledWith(1);
  });

  it("disables previous button on first page", () => {
    render(
      <Pagination
        currentPage={1}
        totalPages={3}
        onPageChange={mockOnPageChange}
        itemsPerPage={10}
        totalItems={25}
      />
    );
    
    // Try to find by text first (mobile version), then by role
    const prevButtons = screen.getAllByText("Previous");
    const prevButton = prevButtons[0]; // Use the first one (mobile version)
    expect(prevButton).toBeDisabled();
  });

  it("disables next button on last page", () => {
    render(
      <Pagination
        currentPage={3}
        totalPages={3}
        onPageChange={mockOnPageChange}
        itemsPerPage={10}
        totalItems={25}
      />
    );
    
    // Try to find by text first (mobile version), then by role
    const nextButtons = screen.getAllByText("Next");
    const nextButton = nextButtons[0]; // Use the first one (mobile version)
    expect(nextButton).toBeDisabled();
  });

  it("calls onPageChange when page number is clicked", () => {
    render(
      <Pagination
        currentPage={1}
        totalPages={3}
        onPageChange={mockOnPageChange}
        itemsPerPage={10}
        totalItems={25}
      />
    );
    
    const page2Button = screen.getByText("2");
    fireEvent.click(page2Button);
    
    expect(mockOnPageChange).toHaveBeenCalledWith(2);
  });
});

