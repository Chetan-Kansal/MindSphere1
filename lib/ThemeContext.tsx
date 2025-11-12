"use client";

import React, { createContext, useContext, useEffect, useState, ReactNode } from "react";

type Theme = "light" | "dark";

interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>("light");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // Load theme from localStorage on mount
    const savedTheme = localStorage.getItem("theme") as Theme | null;
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const initialTheme = savedTheme || (prefersDark ? "dark" : "light");
    setTheme(initialTheme);
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    
    // Update localStorage and document
    localStorage.setItem("theme", theme);
    const root = document.documentElement;
    
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [theme, mounted]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  if (!mounted) {
    return <>{children}</>;
  }

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    // Graceful fallback when hook is used outside of a ThemeProvider.
    // This prevents the app from crashing in edge-cases (e.g., someone
    // renders a client component before the provider mounts). We warn
    // so developers can notice and fix provider placement, but return
    // a sensible default to keep the UI functional.
    if (typeof window !== "undefined") {
      // prefer system preference when available
      const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
      // eslint-disable-next-line no-console
      console.warn("useTheme used outside ThemeProvider — returning fallback theme (\"" + (prefersDark ? "dark" : "light") + "\").");
      return {
        theme: prefersDark ? "dark" : "light",
        toggleTheme: () => {
          /* no-op fallback */
        },
      };
    }

    // Server-side fallback
    return {
      theme: "light",
      toggleTheme: () => {},
    };
  }
  return context;
}
