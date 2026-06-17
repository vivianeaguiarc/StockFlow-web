"use client";

import { useLocale } from "next-intl";
import { useCallback, useEffect, useSyncExternalStore } from "react";

import {
  getNotifications,
  getUnreadCount,
  markAllNotificationsAsRead,
  markNotificationAsRead,
  persistDemoNotificationsIfNeeded,
} from "@/features/notifications/services/notification-service";
import { subscribeNotifications } from "@/features/notifications/services/notifications-storage";
import type { Notification } from "@/features/notifications/types/notification";
import { useTenant } from "@/features/tenant/hooks/use-tenant";

function isDemoAuthEnabledFromEnv(): boolean {
  return process.env.NEXT_PUBLIC_ENABLE_DEMO_AUTH === "true";
}

export function useNotifications() {
  const locale = useLocale();
  const isDemoAuthEnabled = isDemoAuthEnabledFromEnv();
  const { activeTenantId } = useTenant();

  const getSnapshot = useCallback(
    (): Notification[] => getNotifications(isDemoAuthEnabled, locale, activeTenantId),
    [activeTenantId, isDemoAuthEnabled, locale],
  );

  useEffect(() => {
    persistDemoNotificationsIfNeeded(isDemoAuthEnabled, locale, activeTenantId);
  }, [activeTenantId, isDemoAuthEnabled, locale]);

  const getServerSnapshot = useCallback((): Notification[] => [], []);

  const notifications = useSyncExternalStore(
    subscribeNotifications,
    getSnapshot,
    getServerSnapshot,
  );

  const unreadCount = getUnreadCount(notifications);

  const markAsRead = useCallback(
    (id: string) => {
      markNotificationAsRead(id, isDemoAuthEnabled, locale, activeTenantId);
    },
    [activeTenantId, isDemoAuthEnabled, locale],
  );

  const markAllAsRead = useCallback(() => {
    markAllNotificationsAsRead(isDemoAuthEnabled, locale, activeTenantId);
  }, [activeTenantId, isDemoAuthEnabled, locale]);

  return {
    notifications,
    unreadCount,
    markAsRead,
    markAllAsRead,
  };
}
