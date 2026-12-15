import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { DEMO_SESSION_STORAGE_KEY } from "@/features/auth/constants/demo-auth";
import { NOTIFICATIONS_LEGACY_STORAGE_KEY } from "@/features/notifications/constants/notifications";
import {
  getNotificationScope,
  setNotificationScope,
} from "@/features/notifications/services/notification-scope";
import {
  getRequestTenantId,
  setRequestTenantId,
} from "@/features/tenant/services/tenant-request-context";
import { ACTIVE_TENANT_STORAGE_KEY } from "@/features/tenant/services/tenant-storage";
import {
  clearSession,
  handleUnauthorizedSession,
  redirectToLogin,
} from "@/services/auth/session-cleanup";
import { getAccessToken, getRefreshToken, setTokens } from "@/services/auth/token-storage";

const assign = vi.fn();

function stubLocation(pathname: string, search = "") {
  vi.stubGlobal("location", { pathname, search, assign });
}

function seedSession() {
  setTokens({ accessToken: "access", refreshToken: "refresh" });
  window.localStorage.setItem(ACTIVE_TENANT_STORAGE_KEY, "tenant-a");
}

function storedKeys(): string[] {
  const storage = window.localStorage;
  return Array.from({ length: storage.length }, (_, index) => storage.key(index) ?? "");
}

describe("session-cleanup", () => {
  beforeEach(() => {
    assign.mockReset();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  describe("clearSession", () => {
    it("remove tokens, marcador demo e tenant ativo", () => {
      seedSession();
      setRequestTenantId("tenant-a");
      window.localStorage.setItem(DEMO_SESSION_STORAGE_KEY, "true");

      clearSession();

      expect(getAccessToken()).toBeNull();
      expect(getRefreshToken()).toBeNull();
      expect(window.localStorage.getItem(DEMO_SESSION_STORAGE_KEY)).toBeNull();
      expect(window.localStorage.getItem(ACTIVE_TENANT_STORAGE_KEY)).toBeNull();
      expect(getRequestTenantId()).toBeNull();
    });

    it("apaga as notificações de todos os escopos e preserva outros dados (achado S2 corrigido)", () => {
      window.localStorage.setItem(NOTIFICATIONS_LEGACY_STORAGE_KEY, "[]");
      window.localStorage.setItem("stockflow_notifications_user_u1_tenant-a", "[]");
      window.localStorage.setItem("stockflow_notifications_demo_pt-BR_tenant-a", "[]");
      window.localStorage.setItem("stockflow_theme", "dark");
      setNotificationScope({ userId: "u1", tenantId: "tenant-a", locale: "pt-BR", isDemo: false });

      clearSession();

      expect(storedKeys().filter((key) => key.startsWith("stockflow_notifications"))).toEqual([]);
      expect(window.localStorage.getItem("stockflow_theme")).toBe("dark");
      expect(getNotificationScope()).toBeNull();
    });
  });

  describe("redirectToLogin", () => {
    it("redireciona preservando locale e rota atual", () => {
      stubLocation("/en-US/products", "?page=2");

      redirectToLogin();

      expect(assign).toHaveBeenCalledWith(
        `/en-US/login?redirect=${encodeURIComponent("/en-US/products?page=2")}`,
      );
    });

    it("o parâmetro redirect inclui o prefixo de locale (comportamento atual — achado A4)", () => {
      stubLocation("/pt-BR/inventory");

      redirectToLogin();

      const target = new URL(assign.mock.calls[0][0] as string, "http://localhost");
      expect(target.searchParams.get("redirect")).toBe("/pt-BR/inventory");
    });

    it("usa o locale padrão quando o path não tem locale conhecido", () => {
      stubLocation("/fr-FR/products");

      redirectToLogin();

      expect(assign).toHaveBeenCalledWith(
        `/pt-BR/login?redirect=${encodeURIComponent("/fr-FR/products")}`,
      );
    });

    it.each(["/login", "/pt-BR/login", "/en-US/login/extra"])(
      "não redireciona quando já está no login (%s)",
      (pathname) => {
        stubLocation(pathname);

        redirectToLogin();

        expect(assign).not.toHaveBeenCalled();
      },
    );
  });

  describe("handleUnauthorizedSession", () => {
    it("limpa a sessão e redireciona em 401 de requisição autenticada", () => {
      stubLocation("/pt-BR/products");
      seedSession();

      handleUnauthorizedSession("/v1/products");

      expect(getAccessToken()).toBeNull();
      expect(window.localStorage.getItem(ACTIVE_TENANT_STORAGE_KEY)).toBeNull();
      expect(assign).toHaveBeenCalledTimes(1);
    });

    it("ignora 401 da própria requisição de login (credenciais inválidas)", () => {
      stubLocation("/pt-BR/login");
      seedSession();

      handleUnauthorizedSession("/v1/auth/login");

      expect(getAccessToken()).toBe("access");
      expect(assign).not.toHaveBeenCalled();
    });

    it("ignora 401 quando há marcador de sessão demo", () => {
      stubLocation("/pt-BR/products");
      seedSession();
      window.localStorage.setItem(DEMO_SESSION_STORAGE_KEY, "true");

      handleUnauthorizedSession("/v1/products");

      expect(getAccessToken()).toBe("access");
      expect(assign).not.toHaveBeenCalled();
    });

    it("trata URL ausente como requisição autenticada", () => {
      stubLocation("/pt-BR/dashboard");
      seedSession();

      handleUnauthorizedSession(undefined);

      expect(getAccessToken()).toBeNull();
      expect(assign).toHaveBeenCalledTimes(1);
    });
  });
});
