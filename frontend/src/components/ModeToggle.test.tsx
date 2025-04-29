import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { ModeToggle } from "./ModeToggle";
import { ThemeProvider } from "next-themes";
import * as DropdownMenuPrimitive from "@radix-ui/react-dropdown-menu";

// Mock next-themes
jest.mock("next-themes", () => ({
  useTheme: () => ({
    setTheme: jest.fn(),
  }),
  ThemeProvider: ({ children }: { children: React.ReactNode }) => <>{children}</>,
}));

// Mock Radix UI components
jest.mock("@radix-ui/react-dropdown-menu", () => ({
  Root: ({ children }: { children: React.ReactNode }) => <div data-testid="dropdown-root">{children}</div>,
  Trigger: ({ children }: { children: React.ReactNode }) => (
    <button data-testid="dropdown-trigger">{children}</button>
  ),
  Portal: ({ children }: { children: React.ReactNode }) => <div data-testid="dropdown-portal">{children}</div>,
  Content: ({ children }: { children: React.ReactNode }) => (
    <div data-testid="dropdown-content">{children}</div>
  ),
  Item: ({ children, onClick }: { children: React.ReactNode; onClick?: () => void }) => (
    <div data-testid="dropdown-item" onClick={onClick}>
      {children}
    </div>
  ),
}));

describe("ModeToggle", () => {
  it("renders theme toggle button", () => {
    render(
      <ThemeProvider>
        <ModeToggle />
      </ThemeProvider>
    );
    
    expect(screen.getByTestId("dropdown-trigger")).toBeInTheDocument();
    expect(screen.getByText("Toggle theme")).toBeInTheDocument();
  });

  it("shows dropdown menu when clicked", async () => {
    render(
      <ThemeProvider>
        <ModeToggle />
      </ThemeProvider>
    );

    const button = screen.getByTestId("dropdown-trigger");
    fireEvent.click(button);

    expect(screen.getByTestId("dropdown-content")).toBeInTheDocument();
    const items = screen.getAllByTestId("dropdown-item");
    expect(items).toHaveLength(3);
    expect(items[0]).toHaveTextContent("Light");
    expect(items[1]).toHaveTextContent("Dark");
    expect(items[2]).toHaveTextContent("System");
  });

  it("calls setTheme with correct theme when menu items are clicked", async () => {
    const mockSetTheme = jest.fn();
    jest.spyOn(require("next-themes"), "useTheme").mockImplementation(() => ({
      setTheme: mockSetTheme,
    }));

    render(
      <ThemeProvider>
        <ModeToggle />
      </ThemeProvider>
    );

    // Open dropdown
    const button = screen.getByTestId("dropdown-trigger");
    fireEvent.click(button);

    // Get all menu items
    const items = screen.getAllByTestId("dropdown-item");
    
    // Click Light option
    fireEvent.click(items[0]);
    expect(mockSetTheme).toHaveBeenCalledWith("light");

    // Click Dark option
    fireEvent.click(items[1]);
    expect(mockSetTheme).toHaveBeenCalledWith("dark");

    // Click System option
    fireEvent.click(items[2]);
    expect(mockSetTheme).toHaveBeenCalledWith("system");
  });

  it("renders sun and moon icons", () => {
    render(
      <ThemeProvider>
        <ModeToggle />
      </ThemeProvider>
    );

    const sunIcon = document.querySelector(".scale-100");
    const moonIcon = document.querySelector(".scale-0");

    expect(sunIcon).toBeInTheDocument();
    expect(moonIcon).toBeInTheDocument();
  });
});
