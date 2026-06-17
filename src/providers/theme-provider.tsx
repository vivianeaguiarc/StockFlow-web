"use client";

import type { PropsWithChildren } from "react";
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

import {
  persistThemePreference,
  readStoredTheme,
  resolveTheme,
  type Theme,
} from "@/constants/theme";

export type ThemeContextValue = {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
  isDarkMode: boolean;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

type ThemeProviderProps = PropsWithChildren<{
  initialTheme?: Theme;
}>;

export function ThemeProvider({ children, initialTheme = "light" }: ThemeProviderProps) {
  const [theme, setThemeState] = useState<Theme>(initialTheme);

  useEffect(() => {
    const stored = readStoredTheme();
    const resolved = stored ? resolveTheme(stored) : initialTheme;

    persistThemePreference(resolved);

    if (resolved !== initialTheme) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time legacy localStorage sync
      setThemeState(resolved);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps -- mount only
  }, []);

  const setTheme = useCallback((nextTheme: Theme) => {
    setThemeState(nextTheme);
    persistThemePreference(nextTheme);
  }, []);

  const toggleTheme = useCallback(() => {
    setThemeState((current) => {
      const nextTheme: Theme = current === "dark" ? "light" : "dark";
      persistThemePreference(nextTheme);
      return nextTheme;
    });
  }, []);

  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)");

    const handleChange = () => {
      if (readStoredTheme() !== null) return;

      const resolved = resolveTheme(null);
      setThemeState(resolved);
      persistThemePreference(resolved);
    };

    media.addEventListener("change", handleChange);
    return () => media.removeEventListener("change", handleChange);
  }, []);

  const value = useMemo<ThemeContextValue>(
    () => ({
      theme,
      setTheme,
      toggleTheme,
      isDarkMode: theme === "dark",
    }),
    [setTheme, theme, toggleTheme],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useThemeContext() {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error("useThemeContext deve ser usado dentro de ThemeProvider.");
  }

  return context;
}
