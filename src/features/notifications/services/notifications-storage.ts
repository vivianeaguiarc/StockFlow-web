import { resolveDemoLocale } from "@/demo/locale";
import { DEFAULT_DEMO_TENANT_ID } from "@/demo/tenants";
import {
  NOTIFICATIONS_CHANGE_EVENT,
  NOTIFICATIONS_DEMO_STORAGE_KEY_PREFIX,
  NOTIFICATIONS_STORAGE_KEY,
} from "@/features/notifications/constants/notifications";
import type { Notification } from "@/features/notifications/types/notification";
import { defaultLocale } from "@/i18n/config";
import { isDemoSessionActive } from "@/services/auth/demo-session";

function getStorage(): Storage | null {
  if (typeof window === "undefined") return null;
  return window.localStorage;
}

function isValidNotification(value: unknown): value is Notification {
  if (!value || typeof value !== "object") return false;

  const record = value as Notification;
  return (
    typeof record.id === "string" &&
    typeof record.title === "string" &&
    typeof record.description === "string" &&
    typeof record.type === "string" &&
    typeof record.priority === "string" &&
    typeof record.source === "string" &&
    typeof record.read === "boolean" &&
    typeof record.createdAt === "string"
  );
}

let cachedStorageKey = "";
let cachedSerialized: string | null | undefined;
let cachedNotifications: Notification[] = [];

function parseNotifications(raw: string, storageKey: string): Notification[] {
  const storage = getStorage();

  try {
    const parsed = JSON.parse(raw) as Notification[];
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(isValidNotification);
  } catch {
    storage?.removeItem(storageKey);
    return [];
  }
}

/** Snapshot estável para useSyncExternalStore — reutiliza referência quando o storage não mudou. */
export function getNotificationsSnapshot(storageKey: string): Notification[] {
  const storage = getStorage();
  if (!storage) return [];

  const raw = storage.getItem(storageKey);

  if (storageKey === cachedStorageKey && raw === cachedSerialized) {
    return cachedNotifications;
  }

  const parsed = raw ? parseNotifications(raw, storageKey) : [];

  cachedStorageKey = storageKey;
  cachedSerialized = raw;
  cachedNotifications = parsed;

  return parsed;
}

export function resolveNotificationsStorageKey(
  isDemoAuthEnabled = false,
  locale: string = defaultLocale,
  tenantId?: string | null,
): string {
  if (isDemoAuthEnabled && isDemoSessionActive(isDemoAuthEnabled)) {
    const tenantSegment = tenantId ?? DEFAULT_DEMO_TENANT_ID;
    return `${NOTIFICATIONS_DEMO_STORAGE_KEY_PREFIX}_${resolveDemoLocale(locale)}_${tenantSegment}`;
  }

  return NOTIFICATIONS_STORAGE_KEY;
}

export function subscribeNotifications(onStoreChange: () => void): () => void {
  const notify = onStoreChange;

  window.addEventListener("storage", notify);
  window.addEventListener(NOTIFICATIONS_CHANGE_EVENT, notify);

  return () => {
    window.removeEventListener("storage", notify);
    window.removeEventListener(NOTIFICATIONS_CHANGE_EVENT, notify);
  };
}

export function dispatchNotificationsChange(): void {
  window.dispatchEvent(new Event(NOTIFICATIONS_CHANGE_EVENT));
}

export function readNotifications(storageKey: string): Notification[] {
  return getNotificationsSnapshot(storageKey);
}

export function writeNotifications(storageKey: string, notifications: Notification[]): void {
  const storage = getStorage();
  const serialized = JSON.stringify(notifications);
  storage?.setItem(storageKey, serialized);

  cachedStorageKey = storageKey;
  cachedSerialized = serialized;
  cachedNotifications = notifications;

  dispatchNotificationsChange();
}
