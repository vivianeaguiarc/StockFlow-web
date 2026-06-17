"use client";

import Link from "next/link";
import { useState, useSyncExternalStore } from "react";

import {
  getCookieConsentSnapshot,
  saveCookieConsent,
  subscribeCookieConsent,
} from "@/components/privacy/cookie-consent-storage";
import { Button } from "@/components/ui";
import type { CookieConsentStatus } from "@/constants/privacy";
import { cn } from "@/utils/cn";

function subscribeNoop() {
  return () => {};
}

function getClientSnapshot() {
  return true;
}

function getServerSnapshot() {
  return false;
}

export function CookieConsentBanner() {
  const isMounted = useSyncExternalStore(subscribeNoop, getClientSnapshot, getServerSnapshot);

  const storedStatus = useSyncExternalStore(
    subscribeCookieConsent,
    getCookieConsentSnapshot,
    () => "unset" as const,
  );

  const [localStatus, setLocalStatus] = useState<CookieConsentStatus | "unset" | undefined>(
    undefined,
  );

  const consentStatus = localStatus !== undefined ? localStatus : storedStatus;

  if (!isMounted || consentStatus !== "unset") {
    return null;
  }

  const handleChoice = (status: CookieConsentStatus) => {
    saveCookieConsent(status);
    setLocalStatus(status);
  };

  return (
    <div
      className={cn(
        "fixed inset-x-0 bottom-0 z-50 border-t border-border bg-surface/95 p-4 shadow-lg backdrop-blur-sm sm:p-5",
      )}
      role="dialog"
      aria-labelledby="cookie-consent-title"
      aria-describedby="cookie-consent-description"
    >
      <div className="mx-auto flex max-w-5xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-2">
          <p id="cookie-consent-title" className="text-sm font-semibold text-foreground">
            Privacidade e cookies
          </p>
          <p
            id="cookie-consent-description"
            className="text-sm leading-relaxed text-muted-foreground"
          >
            Utilizamos armazenamento local essencial para autenticação e preferências. Cookies de
            analytics ainda não estão ativos nesta versão. Consulte a{" "}
            <Link
              href="/privacy-policy"
              className="font-medium text-primary underline-offset-4 hover:underline"
            >
              Política de Privacidade
            </Link>
            .
          </p>
        </div>

        <div className="flex shrink-0 flex-wrap gap-2">
          <Button variant="outline" size="sm" onClick={() => handleChoice("rejected")}>
            Recusar opcionais
          </Button>
          <Button size="sm" onClick={() => handleChoice("accepted")}>
            Aceitar
          </Button>
        </div>
      </div>
    </div>
  );
}
