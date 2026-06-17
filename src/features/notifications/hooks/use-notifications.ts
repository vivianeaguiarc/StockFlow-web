"use client";

import { useCallback, useSyncExternalStore } from "react";

import {
  getNotifications,
  getUnreadCount,
  markAllNotificationsAsRead,
  markNotificationAsRead,
} from "@/features/notifications/services/notification-service";
import { subscribeNotifications } from "@/features/notifications/services/notifications-storage";
import type { Notification } from "@/features/notifications/types/notification";

function isDemoAuthEnabledFromEnv(): boolean {
  return process.env.NEXT_PUBLIC_ENABLE_DEMO_AUTH === "true";
}

function getSnapshot(): Notification[] {
  return getNotifications(isDemoAuthEnabledFromEnv());
}

function getServerSnapshot(): Notification[] {
  return [];
}

export function useNotifications() {
  const isDemoAuthEnabled = isDemoAuthEnabledFromEnv();

  const notifications = useSyncExternalStore(
    subscribeNotifications,
    getSnapshot,
    getServerSnapshot,
  );

  const unreadCount = getUnreadCount(notifications);

  const markAsRead = useCallback(
    (id: string) => {
      markNotificationAsRead(id, isDemoAuthEnabled);
    },
    [isDemoAuthEnabled],
  );

  const markAllAsRead = useCallback(() => {
    markAllNotificationsAsRead(isDemoAuthEnabled);
  }, [isDemoAuthEnabled]);

  return {
    notifications,
    unreadCount,
    markAsRead,
    markAllAsRead,
  };
}
