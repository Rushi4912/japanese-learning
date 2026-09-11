"use client";

import { useEffect, useState } from "react";

type Theme = "light" | "dark" | "system";

function getResolvedTheme(): "light" | "dark" {
  if (typeof window === "undefined") {
    return "light";
  }

  const root = document.documentElement;
  if (root.classList.contains("dark")) {
    return "dark";
  }
  if (root.classList.contains("light")) {
    return "light";
  }

  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

function applyTheme(theme: Theme) {
  const root = document.documentElement;
  root.classList.remove("light", "dark");

  if (theme === "dark") {
    root.classList.add("dark");
    localStorage.setItem("theme", "dark");
    return;
  }

  if (theme === "light") {
    root.classList.add("light");
    localStorage.setItem("theme", "light");
    return;
  }

  localStorage.removeItem("theme");
  if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
    root.classList.add("dark");
  }
}

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>("system");
  const [resolved, setResolved] = useState<"light" | "dark">("light");

  useEffect(() => {
    const stored = localStorage.getItem("theme");
    if (stored === "light" || stored === "dark") {
      setTheme(stored);
    } else {
      setTheme("system");
    }
    setResolved(getResolvedTheme());

    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = () => {
      if (!localStorage.getItem("theme")) {
        setResolved(getResolvedTheme());
      }
    };
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  const cycle = () => {
    const next: Theme =
      theme === "system" ? "light" : theme === "light" ? "dark" : "system";
    applyTheme(next);
    setTheme(next);
    setResolved(getResolvedTheme());
  };

  const label =
    theme === "system"
      ? `System (${resolved})`
      : theme === "light"
        ? "Light"
        : "Dark";

  return (
    <button
      type="button"
      onClick={cycle}
      className="rounded border border-sand bg-paper px-4 py-2 font-sans text-14 text-ink transition-colors hover:bg-sand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo"
      aria-label={`Theme: ${label}. Click to change.`}
    >
      Theme: {label}
    </button>
  );
}
