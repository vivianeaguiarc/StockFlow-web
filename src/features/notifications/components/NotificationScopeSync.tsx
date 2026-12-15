"use client";

import { useEffect, useLayoutEffect } from "react";

import { useNotificationScope } from "@/features/notifications/hooks/use-notification-scope";
import { setNotificationScope } from "@/features/notifications/services/notification-scope";
import { removeLegacyNotifications } from "@/features/notifications/services/notifications-storage";

/**
 * Mantém o escopo de notificações desta aba em sincronia com a sessão e o
 * tenant. Quem grava notificações fora de componentes (mutations, realtime)
 * usa esse escopo. Não renderiza nada.
 */
export function NotificationScopeSync() {
  const scope = useNotificationScope();

  useEffect(() => {
    removeLegacyNotifications();
  }, []);

  useLayoutEffect(() => {
    setNotificationScope(scope);
    return () => setNotificationScope(null);
  }, [scope]);

  return null;
}
