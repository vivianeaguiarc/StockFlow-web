"use client";

import { useLocale } from "next-intl";
import { useMemo } from "react";

import { useSession } from "@/features/auth/hooks/use-session";
import type { NotificationScope } from "@/features/notifications/services/notification-scope";
import { useTenant } from "@/features/tenant/hooks/use-tenant";

/**
 * Escopo das notificações a partir da sessão, do tenant ativo e do idioma.
 * Retorna `null` sem sessão ou enquanto o tenant não está resolvido, para que
 * nada seja lido nem gravado numa chave provisória.
 *
 * O modo demo vem de `useSession`, que usa a flag de runtime do
 * `EnvConfigProvider` (achado F6), e não a variável de build.
 */
export function useNotificationScope(): NotificationScope | null {
  const locale = useLocale();
  const { user, isAuthenticated, isDemoMode } = useSession();
  const { activeTenantId, isReady } = useTenant();
  const userId = user?.id ?? null;

  return useMemo(() => {
    if (!isAuthenticated || !userId || !isReady) return null;

    return { userId, tenantId: activeTenantId, locale, isDemo: isDemoMode };
  }, [activeTenantId, isAuthenticated, isDemoMode, isReady, locale, userId]);
}
