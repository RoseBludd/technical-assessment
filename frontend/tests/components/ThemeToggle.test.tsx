import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import ThemeToggle from "@/components/ThemeToggle";

const THEME_KEY = "app-theme";

const mockLocalStorage = () => {
  let store: Record<string, string> = {};

  return {
    getItem: (key: string) => store[key] || null,
    setItem: (key: string, value: string) => {
      store[key] = value.toString();
    },
    clear: () => {
      store = {};
    },
    removeItem: (key: string) => {
      delete store[key];
    },
  };
};

Object.defineProperty(window, "localStorage", {
  value: mockLocalStorage(),
  writable: true,
  configurable: true,
});

describe("ThemeToggle", () => {
  beforeEach(() => {
    window.localStorage.clear();
    document.documentElement.removeAttribute("data-theme");
    jest.spyOn(window.localStorage, "setItem");
    jest.spyOn(window.localStorage, "getItem");
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it("renders and toggles theme, updating localStorage and document attribute", async () => {
    render(<ThemeToggle />);

    // Wait for initial theme application
    await waitFor(() => {
      expect(screen.getByRole("button")).toHaveAccessibleName("Toggle dark mode");
    });

    const button = screen.getByRole("button");

    expect(button.textContent).toBe("☀️");
    expect(document.documentElement.getAttribute("data-theme")).toBe("light");
    expect(window.localStorage.setItem).toHaveBeenCalledWith(THEME_KEY, "light");

    // Toggle to dark mode
    fireEvent.click(button);
    await waitFor(() => {
      expect(button).toHaveAccessibleName("Toggle light mode");
    });

    expect(button.textContent).toBe("🌙");
    expect(document.documentElement.getAttribute("data-theme")).toBe("dark");
    expect(window.localStorage.setItem).toHaveBeenCalledWith(THEME_KEY, "dark");

    // Toggle back to light mode
    fireEvent.click(button);
    await waitFor(() => {
      expect(button).toHaveAccessibleName("Toggle dark mode");
    });

    expect(button.textContent).toBe("☀️");
    expect(document.documentElement.getAttribute("data-theme")).toBe("light");
    expect(window.localStorage.setItem).toHaveBeenLastCalledWith(THEME_KEY, "light");
  });

  it("loads theme from localStorage on initial render (dark mode)", async () => {
    window.localStorage.setItem(THEME_KEY, "dark");
    render(<ThemeToggle />);

    await waitFor(() => {
      expect(screen.getByRole("button")).toHaveAccessibleName("Toggle light mode");
    });
    const button = screen.getByRole("button");

    expect(button.textContent).toBe("🌙");
    expect(document.documentElement.getAttribute("data-theme")).toBe("dark");
    expect(window.localStorage.getItem).toHaveBeenCalledWith(THEME_KEY);
    expect(window.localStorage.setItem).toHaveBeenCalledWith(THEME_KEY, "dark");
  });

  it("defaults to light theme if localStorage has an invalid or null value", async () => {
    (window.localStorage.getItem as jest.Mock).mockReturnValueOnce(null);
    render(<ThemeToggle />);

    await waitFor(() => {
      expect(screen.getByRole("button")).toHaveAccessibleName("Toggle dark mode");
    });

    const button = screen.getByRole("button");

    expect(button.textContent).toBe("☀️");
    expect(document.documentElement.getAttribute("data-theme")).toBe("light");
    expect(window.localStorage.setItem).toHaveBeenCalledWith(THEME_KEY, "light");
  });
});
