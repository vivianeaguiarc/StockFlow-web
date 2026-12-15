"use client";

import { useCallback, useEffect, useSyncExternalStore } from "react";

import { useNotificationScope } from "@/features/notifications/hooks/use-notification-scope";
import {
  getNotifications,
  getUnreadCount,
  markAllNotificationsAsRead,
  markNotificationAsRead,
  persistDemoNotificationsIfNeeded,
} from "@/features/notifications/services/notification-service";
import { subscribeNotifications } from "@/features/notifications/services/notifications-storage";
import type { Notification } from "@/features/notifications/types/notification";

export function useNotifications() {
  const scope = useNotificationScope();

  const getSnapshot = useCallback((): Notification[] => getNotifications(scope), [scope]);

  useEffect(() => {
    persistDemoNotificationsIfNeeded(scope);
  }, [scope]);

  const getServerSnapshot = useCallback((): Notification[] => [], []);

  const notifications = useSyncExternalStore(
    subscribeNotifications,
    getSnapshot,
    getServerSnapshot,
  );

  const unreadCount = getUnreadCount(notifications);

  const markAsRead = useCallback(
    (id: string) => {
      markNotificationAsRead(id, scope);
    },
    [scope],
  );

  const markAllAsRead = useCallback(() => {
    markAllNotificationsAsRead(scope);
  }, [scope]);

  return {
    notifications,
    unreadCount,
    markAsRead,
    markAllAsRead,
  };
}
