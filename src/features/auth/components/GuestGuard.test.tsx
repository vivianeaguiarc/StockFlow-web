import { describe, expect, it, vi } from "vitest";

import { GuestGuard } from "@/features/auth/components/GuestGuard";
import { mockRouterReplace } from "@/test/mocks/next-navigation";
import { createMockSession } from "@/test/mocks/session";
import { renderWithProviders, screen } from "@/test/test-utils";

vi.mock("next/navigation", async () => {
  const mocks = await import("@/test/mocks/next-navigation");
  return mocks.createNextNavigationMocks();
});

const useSessionMock = vi.fn();

vi.mock("@/features/auth/hooks/use-session", () => ({
  useSession: () => useSessionMock(),
}));

describe("GuestGuard", () => {
  it("exibe loading enquanto a sessão inicializa", () => {
    useSessionMock.mockReturnValue(createMockSession({ isLoading: true }));

    renderWithProviders(
      <GuestGuard>
        <p>Login</p>
      </GuestGuard>,
    );

    expect(screen.getByLabelText("Carregando")).toBeInTheDocument();
  });

  it("renderiza children para visitante", () => {
    useSessionMock.mockReturnValue(createMockSession({ isAuthenticated: false, isLoading: false }));

    renderWithProviders(
      <GuestGuard>
        <p>Login</p>
      </GuestGuard>,
    );

    expect(screen.getByText("Login")).toBeInTheDocument();
  });

  it("redireciona visitante autenticado para o dashboard", () => {
    useSessionMock.mockReturnValue(
      createMockSession({
        isAuthenticated: true,
        isLoading: false,
        user: { id: "1", email: "user@test.com" },
      }),
    );

    renderWithProviders(
      <GuestGuard>
        <p>Login</p>
      </GuestGuard>,
    );

    expect(screen.queryByText("Login")).not.toBeInTheDocument();
    expect(mockRouterReplace).toHaveBeenCalledWith("/dashboard");
  });
});
