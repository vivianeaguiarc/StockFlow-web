import {
  NOTIFICATIONS_DEMO_STORAGE_KEY_PREFIX,
  NOTIFICATIONS_MAX_STORED,
} from "@/features/notifications/constants/notifications";
import { createDemoNotifications } from "@/features/notifications/demo/demo-notifications";
import type { NotificationScope } from "@/features/notifications/services/notification-scope";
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

const EMPTY_NOTIFICATIONS: Notification[] = [];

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
  scope: NotificationScope,
): Notification[] {
  let fallback = demoNotificationsFallback.get(storageKey);

  if (!fallback) {
    fallback = createDemoNotifications(scope.locale, scope.tenantId ?? undefined);
    demoNotificationsFallback.set(storageKey, fallback);
  }

  return fallback;
}

export function getNotifications(scope: NotificationScope | null): Notification[] {
  const storageKey = resolveNotificationsStorageKey(scope);
  if (!scope || !storageKey) return EMPTY_NOTIFICATIONS;

  const items = getNotificationsSnapshot(storageKey);

  if (items.length > 0) {
    return items;
  }

  if (isDemoStorageKey(storageKey)) {
    return getDemoNotificationsFallback(storageKey, scope);
  }

  return items;
}

/** Persiste seed demo fora do render (ex.: useEffect). */
export function persistDemoNotificationsIfNeeded(scope: NotificationScope | null): void {
  const storageKey = resolveNotificationsStorageKey(scope);
  if (!scope || !storageKey || !isDemoStorageKey(storageKey)) return;

  if (getNotificationsSnapshot(storageKey).length > 0) return;

  writeNotifications(storageKey, getDemoNotificationsFallback(storageKey, scope));
}

/** Grava a notificação no escopo informado; sem escopo (sem sessão), não grava nada. */
export function pushNotification(
  input: CreateNotificationInput,
  scope: NotificationScope | null,
): Notification | null {
  const storageKey = resolveNotificationsStorageKey(scope);
  if (!storageKey) return null;

  const notification = buildNotification(input);
  const next = [notification, ...getNotifications(scope)].slice(0, NOTIFICATIONS_MAX_STORED);

  writeNotifications(storageKey, next);
  return notification;
}

function updateNotifications(
  scope: NotificationScope | null,
  update: (item: Notification) => Notification,
): Notification[] {
  const storageKey = resolveNotificationsStorageKey(scope);
  if (!storageKey) return EMPTY_NOTIFICATIONS;

  const next = getNotifications(scope).map(update);

  writeNotifications(storageKey, next);
  return next;
}

export function markNotificationAsRead(
  id: string,
  scope: NotificationScope | null,
): Notification[] {
  return updateNotifications(scope, (item) => (item.id === id ? { ...item, read: true } : item));
}

export function markAllNotificationsAsRead(scope: NotificationScope | null): Notification[] {
  return updateNotifications(scope, (item) => ({ ...item, read: true }));
}

export function getUnreadCount(notifications: Notification[]): number {
  return notifications.filter((item) => !item.read).length;
}

/** Dispara evento após operações externas (ex.: testes). */
export function notifyNotificationsChanged(): void {
  dispatchNotificationsChange();
}
