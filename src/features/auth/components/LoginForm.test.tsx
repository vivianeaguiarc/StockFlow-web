import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { LoginForm } from "@/features/auth/components/LoginForm";
import { renderWithProviders, screen, waitFor } from "@/test/test-utils";

vi.mock("next/navigation", async () => {
  const mocks = await import("@/test/mocks/next-navigation");
  return mocks.createNextNavigationMocks();
});

vi.mock("@/providers/env-config-provider", () => ({
  useIsDemoAuthEnabled: () => false,
}));

vi.mock("@/constants/env", () => ({
  env: {
    isDemoAuthEnabled: false,
    isApiUrlConfigured: true,
    apiUrl: "https://example.com/api",
  },
}));

const mutateMock = vi.fn();
const resetMutationMock = vi.fn();
const enterDemoModeMock = vi.fn();

vi.mock("@/features/auth/hooks/use-login", () => ({
  useLogin: () => ({
    mutate: mutateMock,
    isPending: false,
    error: null,
    reset: resetMutationMock,
  }),
}));

vi.mock("@/features/auth/hooks/use-auth", () => ({
  useAuth: () => ({
    enterDemoMode: enterDemoModeMock,
  }),
}));

describe("LoginForm", () => {
  it("renderiza campos de e-mail e senha", () => {
    renderWithProviders(<LoginForm />);

    expect(screen.getByLabelText(/e-mail/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/senha/i)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Entrar" })).toBeInTheDocument();
  });

  it("valida campos obrigatórios antes de enviar", async () => {
    const user = userEvent.setup();

    renderWithProviders(<LoginForm />);

    await user.click(screen.getByRole("button", { name: "Entrar" }));

    expect(await screen.findByText("E-mail é obrigatório")).toBeInTheDocument();
    expect(mutateMock).not.toHaveBeenCalled();
  });

  it("envia credenciais via mutation ao submeter formulário válido", async () => {
    const user = userEvent.setup();

    renderWithProviders(<LoginForm />);

    await user.type(screen.getByLabelText(/e-mail/i), "user@test.com");
    await user.type(screen.getByLabelText(/senha/i), "secret123");
    await user.click(screen.getByRole("button", { name: "Entrar" }));

    await waitFor(() => {
      expect(mutateMock).toHaveBeenCalledWith(
        { email: "user@test.com", password: "secret123" },
        expect.objectContaining({ onSuccess: expect.any(Function) }),
      );
    });
  });
});
