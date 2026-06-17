import {
  NOTIFICATIONS_DEMO_STORAGE_KEY_PREFIX,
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

function isDemoStorageKey(storageKey: string): boolean {
  return storageKey.startsWith(NOTIFICATIONS_DEMO_STORAGE_KEY_PREFIX);
}

/** Referência estável para leitura em getSnapshot — sem efeitos colaterais. */
const demoNotificationsFallback = new Map<string, Notification[]>();

function getDemoNotificationsFallback(
  storageKey: string,
  locale?: string,
  tenantId?: string | null,
): Notification[] {
  let fallback = demoNotificationsFallback.get(storageKey);

  if (!fallback) {
    fallback = createDemoNotifications(locale, tenantId ?? undefined);
    demoNotificationsFallback.set(storageKey, fallback);
  }

  return fallback;
}

export function getNotifications(
  isDemoAuthEnabled = false,
  locale?: string,
  tenantId?: string | null,
): Notification[] {
  const storageKey = resolveNotificationsStorageKey(isDemoAuthEnabled, locale, tenantId);
  const items = getNotificationsSnapshot(storageKey);

  if (items.length > 0) {
    return items;
  }

  if (isDemoStorageKey(storageKey)) {
    return getDemoNotificationsFallback(storageKey, locale, tenantId);
  }

  return items;
}

/** Persiste seed demo fora do render (ex.: useEffect). */
export function persistDemoNotificationsIfNeeded(
  isDemoAuthEnabled = false,
  locale?: string,
  tenantId?: string | null,
): void {
  const storageKey = resolveNotificationsStorageKey(isDemoAuthEnabled, locale, tenantId);
  const items = getNotificationsSnapshot(storageKey);

  if (!isDemoStorageKey(storageKey) || items.length > 0) {
    return;
  }

  writeNotifications(storageKey, getDemoNotificationsFallback(storageKey, locale, tenantId));
}

export function pushNotification(
  input: CreateNotificationInput,
  isDemoAuthEnabled = false,
  locale?: string,
  tenantId?: string | null,
): Notification {
  const storageKey = resolveNotificationsStorageKey(isDemoAuthEnabled, locale, tenantId);
  const current = getNotifications(isDemoAuthEnabled, locale, tenantId);
  const notification = buildNotification(input);
  const next = [notification, ...current].slice(0, NOTIFICATIONS_MAX_STORED);

  writeNotifications(storageKey, next);
  return notification;
}

export function markNotificationAsRead(
  id: string,
  isDemoAuthEnabled = false,
  locale?: string,
  tenantId?: string | null,
): Notification[] {
  const storageKey = resolveNotificationsStorageKey(isDemoAuthEnabled, locale, tenantId);
  const current = getNotifications(isDemoAuthEnabled, locale, tenantId);
  const next = current.map((item) => (item.id === id ? { ...item, read: true } : item));

  writeNotifications(storageKey, next);
  return next;
}

export function markAllNotificationsAsRead(
  isDemoAuthEnabled = false,
  locale?: string,
  tenantId?: string | null,
): Notification[] {
  const storageKey = resolveNotificationsStorageKey(isDemoAuthEnabled, locale, tenantId);
  const current = getNotifications(isDemoAuthEnabled, locale, tenantId);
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
