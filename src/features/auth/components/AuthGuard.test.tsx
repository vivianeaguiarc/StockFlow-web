import { describe, expect, it, vi } from "vitest";

import { AuthGuard } from "@/features/auth/components/AuthGuard";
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

describe("AuthGuard", () => {
  it("exibe loading enquanto a sessão inicializa", () => {
    useSessionMock.mockReturnValue(createMockSession({ isLoading: true }));

    renderWithProviders(
      <AuthGuard>
        <p>Conteúdo privado</p>
      </AuthGuard>,
    );

    expect(screen.getByLabelText("Verificando sessão")).toBeInTheDocument();
    expect(screen.queryByText("Conteúdo privado")).not.toBeInTheDocument();
  });

  it("renderiza children quando autenticado", () => {
    useSessionMock.mockReturnValue(
      createMockSession({
        isAuthenticated: true,
        user: { id: "1", email: "user@test.com" },
      }),
    );

    renderWithProviders(
      <AuthGuard>
        <p>Conteúdo privado</p>
      </AuthGuard>,
    );

    expect(screen.getByText("Conteúdo privado")).toBeInTheDocument();
  });

  it("redireciona para login quando não autenticado", () => {
    useSessionMock.mockReturnValue(createMockSession({ isAuthenticated: false, isLoading: false }));

    renderWithProviders(
      <AuthGuard>
        <p>Conteúdo privado</p>
      </AuthGuard>,
    );

    expect(screen.queryByText("Conteúdo privado")).not.toBeInTheDocument();
    expect(mockRouterReplace).toHaveBeenCalledWith("/login?redirect=%2Fdashboard");
  });
});
