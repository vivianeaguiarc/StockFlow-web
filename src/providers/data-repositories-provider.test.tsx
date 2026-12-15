import { renderHook } from "@testing-library/react";
import type { PropsWithChildren } from "react";
import { describe, expect, it, vi } from "vitest";

import { DataRepositoriesProvider } from "@/providers/data-repositories-provider";
import { apiRepositories, useRepositories } from "@/services/repositories";
import { AllProviders, createMockAuthContextValue, createTestQueryClient } from "@/test/test-utils";

const auth = vi.hoisted(() => ({ isDemoMode: false }));

vi.mock("@/providers/auth-provider", () => ({
  useAuth: () => createMockAuthContextValue({ isDemoMode: auth.isDemoMode }),
}));

vi.mock("@/features/tenant/hooks/use-tenant", () => ({
  useTenant: () => ({ activeTenantId: "tenant-demo-stockflow", isReady: true }),
}));

function wrapper({ children }: PropsWithChildren) {
  return (
    <AllProviders queryClient={createTestQueryClient()}>
      <DataRepositoriesProvider>{children}</DataRepositoriesProvider>
    </AllProviders>
  );
}

describe("DataRepositoriesProvider", () => {
  it("usa a API real fora do modo demo", () => {
    auth.isDemoMode = false;

    const { result } = renderHook(() => useRepositories(), { wrapper });

    expect(result.current).toBe(apiRepositories);
  });

  it("usa os repositórios do demo numa sessão demo", () => {
    auth.isDemoMode = true;

    const { result } = renderHook(() => useRepositories(), { wrapper });

    expect(result.current.source).toBe("demo");
  });

  it("sem provider, o padrão é a API real", () => {
    const { result } = renderHook(() => useRepositories());

    expect(result.current).toBe(apiRepositories);
  });
});
