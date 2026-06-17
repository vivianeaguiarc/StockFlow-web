"use client";

import * as Sentry from "@sentry/nextjs";
import { useEffect } from "react";

import { useAuth } from "@/providers/auth-provider";

/**
 * Sincroniza o usuário autenticado com o Sentry sem enviar tokens ou dados de demo sensíveis.
 */
export function SentryUserSync() {
  const { user, isDemoMode, isInitializing } = useAuth();

  useEffect(() => {
    if (isInitializing) return;

    if (!user) {
      Sentry.setUser(null);
      return;
    }

    if (isDemoMode) {
      Sentry.setUser({ id: "demo-user", username: "demo" });
      return;
    }

    Sentry.setUser({
      id: user.id,
      email: user.email,
      username: user.name,
    });
  }, [isDemoMode, isInitializing, user]);

  return null;
}
