"use client";

import { useEffect, useState } from "react";

type Theme = "light" | "dark" | null;

const THEME_KEY = "app-theme";

const ThemeToggle = () => {
  const [theme, setTheme] = useState<Theme>(null);
  const isDarkMode = theme === "dark";
  const accessibleName = isDarkMode ? "Toggle light mode" : "Toggle dark mode";

  useEffect(() => {
    const savedTheme = localStorage.getItem(THEME_KEY) as Theme;

    setTheme(savedTheme || "light"); // Fallback to light if saved theme is null
  }, []);

  useEffect(() => {
    if (theme) {
      document.documentElement.setAttribute("data-theme", theme);
      localStorage.setItem(THEME_KEY, theme);
    }
  }, [theme]);

  return (
    <button
      aria-label={accessibleName}
      className="p-2 rounded border dark:border-gray-600 border-gray-300 bg-white dark:bg-gray-800"
      onClick={() => setTheme((t) => (t === "dark" ? "light" : "dark"))}
      title={accessibleName}
    >
      {isDarkMode ? "🌙" : "☀️"}
    </button>
  );
};

export default ThemeToggle;
