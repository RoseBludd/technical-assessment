"use client";

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";

type Theme = "light" | "dark";

interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType>({
  theme: "light",
  toggleTheme: () => {},
});

export const useTheme = () => useContext(ThemeContext);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>("light");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);

    // Get stored theme or use system preference
    const storedTheme = localStorage.getItem("theme") as Theme | null;

    if (storedTheme) {
      setTheme(storedTheme);
    } else {
      // Check system preference
      const prefersDark = window.matchMedia(
        "(prefers-color-scheme: dark)"
      ).matches;
      setTheme(prefersDark ? "dark" : "light");
    }
  }, []);

  useEffect(() => {
    if (!mounted) return;

    document.documentElement.classList.remove("light", "dark");
    document.documentElement.classList.add(theme);
    document.documentElement.setAttribute("data-theme", theme);
    document.documentElement.style.colorScheme = theme;

    // Store in localStorage
    localStorage.setItem("theme", theme);

    if (theme === "dark") {
      document.documentElement.style.setProperty(
        "--bg-color",
        "rgb(17, 24, 39)"
      );
      document.documentElement.style.setProperty(
        "--text-color",
        "rgb(249, 250, 251)"
      );
      document.body.style.backgroundColor = "rgb(17, 24, 39)";
      document.body.style.color = "rgb(249, 250, 251)";
    } else {
      document.documentElement.style.setProperty("--bg-color", "white");
      document.documentElement.style.setProperty(
        "--text-color",
        "rgb(17, 24, 39)"
      );
      document.body.style.backgroundColor = "white";
      document.body.style.color = "rgb(17, 24, 39)";
    }
  }, [theme, mounted]);

  const toggleTheme = () => {
    setTheme((prevTheme) => {
      const newTheme = prevTheme === "light" ? "dark" : "light";

      // Immediate DOM updates for faster visual response
      document.documentElement.classList.remove("light", "dark");
      document.documentElement.classList.add(newTheme);
      document.documentElement.setAttribute("data-theme", newTheme);
      document.documentElement.style.colorScheme = newTheme;

      if (newTheme === "dark") {
        document.documentElement.style.setProperty(
          "--bg-color",
          "rgb(17, 24, 39)"
        );
        document.documentElement.style.setProperty(
          "--text-color",
          "rgb(249, 250, 251)"
        );
        document.body.style.backgroundColor = "rgb(17, 24, 39)";
        document.body.style.color = "rgb(249, 250, 251)";
      } else {
        document.documentElement.style.setProperty("--bg-color", "white");
        document.documentElement.style.setProperty(
          "--text-color",
          "rgb(17, 24, 39)"
        );
        document.body.style.backgroundColor = "white";
        document.body.style.color = "rgb(17, 24, 39)";
      }

      void document.documentElement.offsetHeight;

      return newTheme;
    });
  };

  // Avoid rendering with wrong theme
  if (!mounted) {
    return <>{children}</>;
  }

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}
