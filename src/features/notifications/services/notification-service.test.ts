import { beforeEach, describe, expect, it } from "vitest";

import { NOTIFICATIONS_LEGACY_STORAGE_KEY } from "@/features/notifications/constants/notifications";
import {
  getNotificationScope,
  type NotificationScope,
  setNotificationScope,
} from "@/features/notifications/services/notification-scope";
import {
  getNotifications,
  markAllNotificationsAsRead,
  pushNotification,
} from "@/features/notifications/services/notification-service";
import {
  removeLegacyNotifications,
  resolveNotificationsStorageKey,
} from "@/features/notifications/services/notifications-storage";
import type { CreateNotificationInput } from "@/features/notifications/types/notification";
import { recordNotificationEvent } from "@/features/notifications/utils/notification-events";

const INPUT: CreateNotificationInput = {
  title: "Produto criado",
  description: "Notebook X foi adicionado ao catálogo.",
  type: "SUCCESS",
  source: "products",
};

function scope(overrides: Partial<NotificationScope> = {}): NotificationScope {
  return { userId: "user-1", tenantId: "tenant-a", locale: "pt-BR", isDemo: false, ...overrides };
}

describe("notificações por escopo", () => {
  beforeEach(() => {
    setNotificationScope(null);
  });

  describe("resolveNotificationsStorageKey", () => {
    it("usa usuário e tenant fora do demo", () => {
      expect(resolveNotificationsStorageKey(scope())).toBe(
        "stockflow_notifications_user_user-1_tenant-a",
      );
    });

    it("mantém a chave por idioma e tenant no demo", () => {
      expect(resolveNotificationsStorageKey(scope({ isDemo: true, locale: "en-US" }))).toBe(
        "stockflow_notifications_demo_en-US_tenant-a",
      );
    });

    it("não tem chave sem sessão", () => {
      expect(resolveNotificationsStorageKey(null)).toBeNull();
    });
  });

  it("isola notificações entre usuários e entre empresas (achado S2)", () => {
    pushNotification(INPUT, scope());

    expect(getNotifications(scope())).toHaveLength(1);
    expect(getNotifications(scope({ userId: "user-2" }))).toEqual([]);
    expect(getNotifications(scope({ tenantId: "tenant-b" }))).toEqual([]);
  });

  it("marca como lidas apenas as do escopo informado", () => {
    pushNotification(INPUT, scope());
    pushNotification(INPUT, scope({ tenantId: "tenant-b" }));

    markAllNotificationsAsRead(scope());

    expect(getNotifications(scope())[0]?.read).toBe(true);
    expect(getNotifications(scope({ tenantId: "tenant-b" }))[0]?.read).toBe(false);
  });

  it("sem sessão não lê nem grava nada", () => {
    expect(pushNotification(INPUT, null)).toBeNull();
    expect(getNotifications(null)).toEqual([]);
    expect(window.localStorage.length).toBe(0);
  });

  describe("recordNotificationEvent", () => {
    it("grava no escopo atual da aba (achado F6)", () => {
      setNotificationScope(scope({ tenantId: "tenant-b" }));

      recordNotificationEvent(INPUT);

      expect(getNotificationScope()?.tenantId).toBe("tenant-b");
      expect(getNotifications(scope({ tenantId: "tenant-b" }))).toHaveLength(1);
      expect(getNotifications(scope())).toEqual([]);
    });

    it("ignora o evento quando não há sessão", () => {
      recordNotificationEvent(INPUT);

      expect(window.localStorage.length).toBe(0);
    });
  });

  it("descarta a chave antiga sem escopo", () => {
    window.localStorage.setItem(NOTIFICATIONS_LEGACY_STORAGE_KEY, JSON.stringify([]));

    removeLegacyNotifications();

    expect(window.localStorage.getItem(NOTIFICATIONS_LEGACY_STORAGE_KEY)).toBeNull();
  });
});
