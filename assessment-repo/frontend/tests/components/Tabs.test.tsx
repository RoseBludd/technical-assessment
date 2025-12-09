import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import Tabs from "@/components/Tabs";

describe("Tabs", () => {
  const mockTabs = [
    {
      id: "tab1",
      label: "Tab 1",
      content: <div>Tab 1 Content</div>,
    },
    {
      id: "tab2",
      label: "Tab 2",
      content: <div>Tab 2 Content</div>,
    },
    {
      id: "tab3",
      label: "Tab 3",
      content: <div>Tab 3 Content</div>,
    },
  ];

  it("renders all tab labels", () => {
    render(<Tabs tabs={mockTabs} />);
    expect(screen.getByText("Tab 1")).toBeInTheDocument();
    expect(screen.getByText("Tab 2")).toBeInTheDocument();
    expect(screen.getByText("Tab 3")).toBeInTheDocument();
  });

  it("shows first tab content by default", () => {
    render(<Tabs tabs={mockTabs} />);
    expect(screen.getByText("Tab 1 Content")).toBeInTheDocument();
    expect(screen.queryByText("Tab 2 Content")).not.toBeInTheDocument();
  });

  it("shows default tab content when specified", () => {
    render(<Tabs tabs={mockTabs} defaultTab="tab2" />);
    expect(screen.getByText("Tab 2 Content")).toBeInTheDocument();
    expect(screen.queryByText("Tab 1 Content")).not.toBeInTheDocument();
  });

  it("switches tab content when clicked", () => {
    render(<Tabs tabs={mockTabs} />);
    
    const tab2Button = screen.getByText("Tab 2");
    fireEvent.click(tab2Button);

    expect(screen.getByText("Tab 2 Content")).toBeInTheDocument();
    expect(screen.queryByText("Tab 1 Content")).not.toBeInTheDocument();
  });

  it("highlights active tab", () => {
    render(<Tabs tabs={mockTabs} />);
    const tab1Button = screen.getByText("Tab 1");
    expect(tab1Button).toHaveClass("text-blue-600");
  });
});


