import {
  NOTIFICATIONS_DEMO_STORAGE_KEY,
  NOTIFICATIONS_MAX_STORED,
} from "@/features/notifications/constants/notifications";
import { createDemoNotifications } from "@/features/notifications/demo/demo-notifications";
import {
  dispatchNotificationsChange,
  getNotificationsSnapshot,
  resolveNotificationsStorageKey,
  writeNotifications,
} from "@/features/notifications/services/notifications-storage";
import type {
  CreateNotificationInput,
  Notification,
} from "@/features/notifications/types/notification";

function createId(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }

  return `notif-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

function buildNotification(input: CreateNotificationInput): Notification {
  return {
    id: createId(),
    title: input.title,
    description: input.description,
    type: input.type,
    priority: input.priority ?? "MEDIUM",
    source: input.source,
    read: false,
    createdAt: new Date().toISOString(),
    href: input.href,
  };
}

export function ensureDemoNotificationsSeeded(storageKey: string): Notification[] {
  const existing = getNotificationsSnapshot(storageKey);

  if (existing.length > 0) {
    return existing;
  }

  if (storageKey !== NOTIFICATIONS_DEMO_STORAGE_KEY) {
    return existing;
  }

  const seeded = createDemoNotifications();
  writeNotifications(storageKey, seeded);
  return seeded;
}

export function getNotifications(isDemoAuthEnabled = false): Notification[] {
  const storageKey = resolveNotificationsStorageKey(isDemoAuthEnabled);
  const items = getNotificationsSnapshot(storageKey);

  if (storageKey === NOTIFICATIONS_DEMO_STORAGE_KEY && items.length === 0) {
    return ensureDemoNotificationsSeeded(storageKey);
  }

  return items;
}

export function pushNotification(
  input: CreateNotificationInput,
  isDemoAuthEnabled = false,
): Notification {
  const storageKey = resolveNotificationsStorageKey(isDemoAuthEnabled);
  const current = getNotifications(isDemoAuthEnabled);
  const notification = buildNotification(input);
  const next = [notification, ...current].slice(0, NOTIFICATIONS_MAX_STORED);

  writeNotifications(storageKey, next);
  return notification;
}

export function markNotificationAsRead(id: string, isDemoAuthEnabled = false): Notification[] {
  const storageKey = resolveNotificationsStorageKey(isDemoAuthEnabled);
  const current = getNotifications(isDemoAuthEnabled);
  const next = current.map((item) => (item.id === id ? { ...item, read: true } : item));

  writeNotifications(storageKey, next);
  return next;
}

export function markAllNotificationsAsRead(isDemoAuthEnabled = false): Notification[] {
  const storageKey = resolveNotificationsStorageKey(isDemoAuthEnabled);
  const current = getNotifications(isDemoAuthEnabled);
  const next = current.map((item) => ({ ...item, read: true }));

  writeNotifications(storageKey, next);
  return next;
}

export function getUnreadCount(notifications: Notification[]): number {
  return notifications.filter((item) => !item.read).length;
}

/** Dispara evento após operações externas (ex.: testes). */
export function notifyNotificationsChanged(): void {
  dispatchNotificationsChange();
}
