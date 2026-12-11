"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

// Switches between the dark theme (default) and the trial light theme by toggling .tz-light on
// <html>. The choice is saved, and a script in layout.tsx applies it before the page paints.
// Which icon shows is decided by CSS (light-preview.css), so it is right from the first paint.

export default function ThemeToggle() {
  const [light, setLight] = useState(false);

  useEffect(() => {
    setLight(document.documentElement.classList.contains("tz-light"));
  }, []);

  const toggle = () => {
    const next = !light;
    document.documentElement.classList.toggle("tz-light", next);
    try {
      localStorage.setItem("tz-theme", next ? "light" : "dark");
    } catch {}
    setLight(next);
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={light ? "Switch to dark theme" : "Switch to light theme"}
      title={light ? "Dark theme" : "Light theme"}
      className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/15 text-white opacity-80 transition-opacity hover:opacity-100"
    >
      <Sun aria-hidden className="tz-theme-sun h-4 w-4" />
      <Moon aria-hidden className="tz-theme-moon h-4 w-4" />
    </button>
  );
}
