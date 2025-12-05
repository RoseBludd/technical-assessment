"use client";

import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  return (
    <button
      className="px-4 py-2 border rounded"
      onClick={() => setDark((d) => !d)}
    >
      {dark ? "Light Mode" : "Dark Mode"}
    </button>
  );
}
