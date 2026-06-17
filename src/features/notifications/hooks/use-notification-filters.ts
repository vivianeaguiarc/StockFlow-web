"use client";

import { useMemo, useState } from "react";

import type {
  Notification,
  NotificationReadFilter,
  NotificationSource,
  NotificationType,
} from "@/features/notifications/types/notification";

export type NotificationFiltersState = {
  search: string;
  readFilter: NotificationReadFilter;
  typeFilter: NotificationType | "all";
  sourceFilter: NotificationSource | "all";
};

const defaultFilters: NotificationFiltersState = {
  search: "",
  readFilter: "all",
  typeFilter: "all",
  sourceFilter: "all",
};

function matchesSearch(notification: Notification, search: string): boolean {
  const query = search.trim().toLowerCase();
  if (!query) return true;

  return (
    notification.title.toLowerCase().includes(query) ||
    notification.description.toLowerCase().includes(query)
  );
}

export function useNotificationFilters(notifications: Notification[]) {
  const [filters, setFilters] = useState<NotificationFiltersState>(defaultFilters);

  const filteredNotifications = useMemo(() => {
    return notifications.filter((notification) => {
      if (filters.readFilter === "read" && !notification.read) return false;
      if (filters.readFilter === "unread" && notification.read) return false;
      if (filters.typeFilter !== "all" && notification.type !== filters.typeFilter) return false;
      if (filters.sourceFilter !== "all" && notification.source !== filters.sourceFilter) {
        return false;
      }

      return matchesSearch(notification, filters.search);
    });
  }, [filters, notifications]);

  return {
    filters,
    setFilters,
    filteredNotifications,
    resetFilters: () => setFilters(defaultFilters),
  };
}
