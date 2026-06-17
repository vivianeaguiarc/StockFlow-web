"use client";

import { useEffect } from "react";

/**
 * Registra o service worker apenas em produção para não interferir no HMR do Next.js.
 */
export function ServiceWorkerRegistration() {
  useEffect(() => {
    if (process.env.NODE_ENV !== "production") return;
    if (!("serviceWorker" in navigator)) return;

    void navigator.serviceWorker.register("/sw.js").catch(() => {
      // Fallback silencioso — a aplicação continua via REST sem PWA offline.
    });
  }, []);

  return null;
}
