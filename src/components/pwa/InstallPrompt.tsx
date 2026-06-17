"use client";

import { useTranslations } from "next-intl";
import { useCallback, useEffect, useState, useSyncExternalStore } from "react";

import { Button, Card } from "@/components/ui";

type BeforeInstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
};

function isStandaloneDisplayMode(): boolean {
  if (typeof window === "undefined") return false;

  return (
    window.matchMedia("(display-mode: standalone)").matches ||
    ("standalone" in navigator &&
      Boolean((navigator as Navigator & { standalone?: boolean }).standalone))
  );
}

function subscribeStandaloneDisplayMode(onStoreChange: () => void): () => void {
  const mediaQuery = window.matchMedia("(display-mode: standalone)");
  mediaQuery.addEventListener("change", onStoreChange);
  window.addEventListener("appinstalled", onStoreChange);

  return () => {
    mediaQuery.removeEventListener("change", onStoreChange);
    window.removeEventListener("appinstalled", onStoreChange);
  };
}

export function InstallPrompt() {
  const t = useTranslations("pwa");
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isInstalling, setIsInstalling] = useState(false);
  const [installAccepted, setInstallAccepted] = useState(false);

  const isStandalone = useSyncExternalStore(
    subscribeStandaloneDisplayMode,
    isStandaloneDisplayMode,
    () => false,
  );

  const isInstalled = isStandalone || installAccepted;

  useEffect(() => {
    const handleBeforeInstallPrompt = (event: Event) => {
      event.preventDefault();
      setDeferredPrompt(event as BeforeInstallPromptEvent);
    };

    const handleAppInstalled = () => {
      setInstallAccepted(true);
      setDeferredPrompt(null);
    };

    window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
    window.addEventListener("appinstalled", handleAppInstalled);

    return () => {
      window.removeEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
      window.removeEventListener("appinstalled", handleAppInstalled);
    };
  }, []);

  const handleInstall = useCallback(async () => {
    if (!deferredPrompt) return;

    setIsInstalling(true);

    try {
      await deferredPrompt.prompt();
      const choice = await deferredPrompt.userChoice;

      if (choice.outcome === "accepted") {
        setInstallAccepted(true);
      }

      setDeferredPrompt(null);
    } finally {
      setIsInstalling(false);
    }
  }, [deferredPrompt]);

  if (isInstalled) {
    return (
      <Card padding="lg" className="ring-1 ring-border/60">
        <p className="text-sm font-medium text-foreground">{t("installedTitle")}</p>
        <p className="mt-1 text-sm text-muted-foreground">{t("installedDescription")}</p>
      </Card>
    );
  }

  if (!deferredPrompt) return null;

  return (
    <Card padding="lg" className="ring-1 ring-primary/20">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <p className="text-sm font-semibold text-foreground">{t("installTitle")}</p>
          <p className="text-sm text-muted-foreground">{t("installDescription")}</p>
        </div>

        <Button type="button" onClick={() => void handleInstall()} disabled={isInstalling}>
          {isInstalling ? t("installing") : t("installAction")}
        </Button>
      </div>
    </Card>
  );
}
