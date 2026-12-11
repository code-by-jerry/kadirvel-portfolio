"use client";

import { useLayoutEffect } from "react";

export function ThemeToggle({ compact = false }: { compact?: boolean }) {
  // Re-apply stored preference after React Strict Mode dev remounts
  useLayoutEffect(() => {
    try {
      const saved = localStorage.getItem("theme");
      if (saved === "dark" || saved === "light") {
        document.documentElement.setAttribute("data-theme", saved);
      }
    } catch {
      // Ignore storage access errors in restricted webviews
    }
  }, []);

  function toggleTheme() {
    const current =
      document.documentElement.getAttribute("data-theme") === "dark"
        ? "dark"
        : "light";
    const next = current === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("theme", next);
    } catch {
      // Ignore storage errors
    }
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="Switch between light and dark theme"
      title="Toggle light / dark theme"
      className={`inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-full border border-line font-medium transition-colors ${
        compact
          ? "h-9 w-9 sm:w-auto sm:px-3.5 text-xs bg-surface/70 text-ink hover:bg-accent-bg hover:text-accent-ink"
          : "px-3.5 py-1.5 text-xs sm:text-sm bg-surface/70 text-ink hover:bg-accent-bg hover:text-accent-ink"
      }`}
    >
      {/* Shown when currently in Light mode -> invites switching to Dark */}
      <span className="theme-show-when-light items-center gap-1.5">
        <svg
          viewBox="0 0 24 24"
          className="h-4 w-4 shrink-0"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
        </svg>
        <span className={compact ? "hidden sm:inline" : "inline"}>Dark</span>
      </span>

      {/* Shown when currently in Dark mode -> invites switching to Light */}
      <span className="theme-show-when-dark items-center gap-1.5">
        <svg
          viewBox="0 0 24 24"
          className="h-4 w-4 shrink-0"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2m-7.07-17.07 1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
        </svg>
        <span className={compact ? "hidden sm:inline" : "inline"}>Light</span>
      </span>
    </button>
  );
}
