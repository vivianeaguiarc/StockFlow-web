import { resolveDemoLocale } from "@/demo/locale";
import { DEFAULT_DEMO_TENANT_ID } from "@/demo/tenants";
import {
  NOTIFICATIONS_CHANGE_EVENT,
  NOTIFICATIONS_DEMO_STORAGE_KEY_PREFIX,
  NOTIFICATIONS_LEGACY_STORAGE_KEY,
  NOTIFICATIONS_STORAGE_KEY_PREFIX,
  NOTIFICATIONS_USER_STORAGE_KEY_PREFIX,
} from "@/features/notifications/constants/notifications";
import type { NotificationScope } from "@/features/notifications/services/notification-scope";
import type { Notification } from "@/features/notifications/types/notification";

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

/**
 * Chave do localStorage para o escopo informado, ou `null` sem sessão.
 * - Demo: por idioma e tenant (dados fictícios do navegador).
 * - Real: por usuário e tenant, para que nada de um usuário ou empresa
 *   apareça para outro no mesmo navegador (achado S2).
 */
export function resolveNotificationsStorageKey(scope: NotificationScope | null): string | null {
  if (!scope) return null;

  const tenantSegment = scope.tenantId ?? (scope.isDemo ? DEFAULT_DEMO_TENANT_ID : "no-tenant");

  if (scope.isDemo) {
    return `${NOTIFICATIONS_DEMO_STORAGE_KEY_PREFIX}_${resolveDemoLocale(scope.locale)}_${tenantSegment}`;
  }

  return `${NOTIFICATIONS_USER_STORAGE_KEY_PREFIX}_${scope.userId}_${tenantSegment}`;
}

/** Remove todas as notificações guardadas neste navegador (logout e 401). */
export function clearStoredNotifications(): void {
  const storage = getStorage();
  if (!storage) return;

  const keys: string[] = [];
  for (let index = 0; index < storage.length; index += 1) {
    const key = storage.key(index);
    if (key?.startsWith(NOTIFICATIONS_STORAGE_KEY_PREFIX)) keys.push(key);
  }

  keys.forEach((key) => storage.removeItem(key));
  dispatchNotificationsChange();
}

/** Descarta a chave antiga sem escopo, que pode conter dados de outro usuário. */
export function removeLegacyNotifications(): void {
  getStorage()?.removeItem(NOTIFICATIONS_LEGACY_STORAGE_KEY);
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
  if (typeof window === "undefined") return;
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
