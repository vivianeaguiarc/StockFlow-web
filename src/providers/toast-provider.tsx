"use client";

import { Toaster } from "sonner";

import { useIsClient } from "@/hooks/use-is-client";
import { useTheme } from "@/hooks/use-theme";

export function ToastProvider() {
  const { theme } = useTheme();
  const isClient = useIsClient();

  if (!isClient) {
    return null;
  }

  return (
    <Toaster
      theme={theme}
      position="top-right"
      richColors
      closeButton
      duration={4500}
      toastOptions={{
        classNames: {
          toast:
            "group toast border border-border bg-card text-foreground shadow-lg [&_[data-description]]:text-muted-foreground",
          title: "text-sm font-medium text-foreground",
          description: "text-sm text-muted-foreground",
          actionButton: "bg-primary text-primary-foreground",
          cancelButton: "bg-muted text-muted-foreground",
          closeButton:
            "border-border bg-card text-foreground hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring",
        },
      }}
    />
  );
}
