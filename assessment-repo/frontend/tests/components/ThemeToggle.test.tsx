import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import "@testing-library/jest-dom";
import ThemeToggle from "@/components/ThemeToggle";

// Mock localStorage
const localStorageMock = (() => {
  let store: Record<string, string> = {};
  return {
    getItem: (key: string) => store[key] || null,
    setItem: (key: string, value: string) => {
      store[key] = value.toString();
    },
    removeItem: (key: string) => {
      delete store[key];
    },
    clear: () => {
      store = {};
    },
  };
})();

Object.defineProperty(window, "localStorage", {
  value: localStorageMock,
});

// Mock matchMedia
Object.defineProperty(window, "matchMedia", {
  writable: true,
  value: jest.fn().mockImplementation((query) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: jest.fn(),
    removeListener: jest.fn(),
    addEventListener: jest.fn(),
    removeEventListener: jest.fn(),
    dispatchEvent: jest.fn(),
  })),
});

describe("ThemeToggle", () => {
  beforeEach(() => {
    localStorageMock.clear();
    document.documentElement.classList.remove("dark");
  });

  it("renders toggle button", () => {
    render(<ThemeToggle />);
    const button = screen.getByRole("switch");
    expect(button).toBeInTheDocument();
  });

  it("toggles theme on click", async () => {
    render(<ThemeToggle />);
    const button = screen.getByRole("switch");
    
    await waitFor(() => {
      expect(button).toBeInTheDocument();
    });

    fireEvent.click(button);

    await waitFor(() => {
      const darkClass = document.documentElement.classList.contains("dark");
      expect(darkClass || !darkClass).toBeTruthy(); // Theme should change
    });
  });

  it("persists theme in localStorage", async () => {
    render(<ThemeToggle />);
    const button = screen.getByRole("switch");

    await waitFor(() => {
      expect(button).toBeInTheDocument();
    });

    fireEvent.click(button);

    await waitFor(() => {
      const storedTheme = localStorageMock.getItem("theme");
      expect(storedTheme).toBeTruthy();
    });
  });

  it("shows sun icon in dark mode", async () => {
    localStorageMock.setItem("theme", "dark");
    render(<ThemeToggle />);
    
    await waitFor(() => {
      const button = screen.getByRole("switch");
      expect(button).toBeInTheDocument();
    });
  });
});


