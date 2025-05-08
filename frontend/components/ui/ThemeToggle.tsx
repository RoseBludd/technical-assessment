"use client";

import { useState, useEffect } from "react";

export default function ThemeToggle() {
  const [darkMode, setDarkMode] = useState(false);
  // Track animation state for smooth icon transition
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    // Check if user has dark mode preference or has previously set it
    const isDarkMode =
      document.documentElement.classList.contains("dark") ||
      localStorage.getItem("theme") === "dark" ||
      (!localStorage.getItem("theme") &&
        window.matchMedia("(prefers-color-scheme: dark)").matches);

    setDarkMode(isDarkMode);

    // Apply the theme
    if (isDarkMode) {
      document.documentElement.classList.add("dark");
    }
  }, []);

  const toggleTheme = () => {
    // Start animation
    setIsAnimating(true);

    // Toggle theme after brief delay for animation
    setTimeout(() => {
      if (darkMode) {
        document.documentElement.classList.remove("dark");
        localStorage.setItem("theme", "light");
      } else {
        document.documentElement.classList.add("dark");
        localStorage.setItem("theme", "dark");
      }
      setDarkMode(!darkMode);

      // End animation
      setTimeout(() => setIsAnimating(false), 300);
    }, 100);
  };

  return (
    <button
      onClick={toggleTheme}
      aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
      className="relative overflow-hidden p-2.5 rounded-full bg-white/10 dark:bg-gray-800/40 backdrop-blur-sm hover:bg-white/20 dark:hover:bg-gray-700/60 transition-all border border-gray-200/30 dark:border-gray-700/30 shadow-sm"
    >
      <div
        className={`transform transition-all duration-500 ${
          isAnimating ? "scale-75 rotate-12 opacity-0" : "scale-100 opacity-100"
        }`}
      >
        {!darkMode ? (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            className="w-5 h-5 text-yellow-500"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z"
            />
          </svg>
        ) : (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            className="w-5 h-5 text-blue-400"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M21.752 15.002A9.718 9.718 0 0118 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 003 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 009.002-5.998z"
            />
          </svg>
        )}
      </div>

      {/* Ripple effect */}
      {isAnimating && (
        <span className="absolute inset-0 transform">
          <span className="animate-ping absolute inset-0 rounded-full bg-sky-400 dark:bg-yellow-400 opacity-20"></span>
        </span>
      )}
    </button>
  );
}
