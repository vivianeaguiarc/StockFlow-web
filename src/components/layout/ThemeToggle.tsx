"use client";

import { useSyncExternalStore } from "react";

import { Button } from "@/components/ui";
import { useTheme } from "@/hooks/use-theme";
import { cn } from "@/utils/cn";

export interface ThemeToggleProps {
  className?: string;
}

function subscribeToMount() {
  return () => {};
}

function getMountedSnapshot() {
  return true;
}

function getMountedServerSnapshot() {
  return false;
}

function useIsMounted() {
  return useSyncExternalStore(subscribeToMount, getMountedSnapshot, getMountedServerSnapshot);
}

function SunIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
    </svg>
  );
}

function MoonIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  );
}

export function ThemeToggle({ className }: ThemeToggleProps) {
  const { isDarkMode, toggleTheme } = useTheme();
  const mounted = useIsMounted();

  const label = mounted
    ? isDarkMode
      ? "Ativar tema claro"
      : "Ativar tema escuro"
    : "Alternar tema claro ou escuro";

  return (
    <Button
      type="button"
      variant="outline"
      size="sm"
      className={cn("size-9 shrink-0 px-0", className)}
      onClick={toggleTheme}
      aria-label={label}
      aria-pressed={mounted ? isDarkMode : undefined}
      title={label}
    >
      {mounted ? (
        isDarkMode ? (
          <SunIcon className="size-4" />
        ) : (
          <MoonIcon className="size-4" />
        )
      ) : (
        <span
          className="size-4 rounded-full border-2 border-current border-t-transparent"
          aria-hidden="true"
        />
      )}
    </Button>
  );
}
