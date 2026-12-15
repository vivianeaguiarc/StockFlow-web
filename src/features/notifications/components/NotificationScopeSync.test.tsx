import { beforeEach, describe, expect, it, vi } from "vitest";

import { NotificationScopeSync } from "@/features/notifications/components/NotificationScopeSync";
import { NOTIFICATIONS_LEGACY_STORAGE_KEY } from "@/features/notifications/constants/notifications";
import {
  getNotificationScope,
  setNotificationScope,
} from "@/features/notifications/services/notification-scope";
import type { TenantContextValue } from "@/features/tenant/context/tenant-provider";
import { createMockSession } from "@/test/mocks/session";
import { renderWithProviders } from "@/test/test-utils";

const useSessionMock = vi.fn();
const useTenantMock = vi.fn();

vi.mock("@/features/auth/hooks/use-session", () => ({
  useSession: () => useSessionMock(),
}));

vi.mock("@/features/tenant/hooks/use-tenant", () => ({
  useTenant: () => useTenantMock(),
}));

function tenant(overrides: Partial<TenantContextValue> = {}): TenantContextValue {
  return {
    memberships: [],
    activeTenant: null,
    activeTenantId: "tenant-a",
    isLoading: false,
    isReady: true,
    setActiveTenant: vi.fn(),
    ...overrides,
  };
}

const LOGGED_IN = createMockSession({ isAuthenticated: true, user: { id: "user-1" } });

describe("NotificationScopeSync", () => {
  beforeEach(() => {
    setNotificationScope(null);
    useSessionMock.mockReturnValue(LOGGED_IN);
    useTenantMock.mockReturnValue(tenant());
  });

  it("publica usuário, tenant, idioma e modo da sessão", () => {
    renderWithProviders(<NotificationScopeSync />);

    expect(getNotificationScope()).toEqual({
      userId: "user-1",
      tenantId: "tenant-a",
      locale: "pt-BR",
      isDemo: false,
    });
  });

  it("acompanha a troca de tenant", () => {
    const { rerender } = renderWithProviders(<NotificationScopeSync />);

    useTenantMock.mockReturnValue(tenant({ activeTenantId: "tenant-b" }));
    rerender(<NotificationScopeSync />);

    expect(getNotificationScope()?.tenantId).toBe("tenant-b");
  });

  it("fica sem escopo enquanto o tenant não está resolvido", () => {
    useTenantMock.mockReturnValue(tenant({ activeTenantId: null, isReady: false }));

    renderWithProviders(<NotificationScopeSync />);

    expect(getNotificationScope()).toBeNull();
  });

  it("fica sem escopo sem sessão", () => {
    useSessionMock.mockReturnValue(createMockSession({ isAuthenticated: false }));

    renderWithProviders(<NotificationScopeSync />);

    expect(getNotificationScope()).toBeNull();
  });

  it("descarta a chave antiga sem escopo ao montar", () => {
    window.localStorage.setItem(NOTIFICATIONS_LEGACY_STORAGE_KEY, "[]");

    renderWithProviders(<NotificationScopeSync />);

    expect(window.localStorage.getItem(NOTIFICATIONS_LEGACY_STORAGE_KEY)).toBeNull();
  });
});
