import { beforeEach, describe, expect, it, vi } from "vitest";

import { productKeys } from "@/features/products/constants/query-keys";
import { useProducts } from "@/features/products/hooks/use-products";
import { productService } from "@/features/products/services/product-service";
import type { ProductListResponse } from "@/features/products/types/product";
import type { ProductFilters } from "@/features/products/types/product-filters";
import { TenantProvider } from "@/features/tenant/context/tenant-provider";
import { useTenant } from "@/features/tenant/hooks/use-tenant";
import { fetchCompanyMemberships } from "@/features/tenant/services/tenant-service";
import { ACTIVE_TENANT_STORAGE_KEY } from "@/features/tenant/services/tenant-storage";
import type { TenantMembership } from "@/features/tenant/types/tenant";
import { createMockSession } from "@/test/mocks/session";
import {
  act,
  createTestQueryClient,
  renderWithProviders,
  screen,
  waitFor,
} from "@/test/test-utils";

const useSessionMock = vi.fn();

vi.mock("@/features/auth/hooks/use-session", () => ({
  useSession: () => useSessionMock(),
}));

vi.mock("@/features/tenant/services/tenant-service", () => ({
  fetchCompanyMemberships: vi.fn(),
}));

vi.mock("@/providers/env-config-provider", () => ({
  useIsDemoAuthEnabled: () => false,
}));

vi.mock("@/features/products/services/product-service", () => ({
  productService: { findAll: vi.fn() },
}));

const FILTERS: ProductFilters = { page: 1, limit: 10 };

// O provider é genérico: com a API real há uma única empresa; com várias
// (como no demo), a troca precisa funcionar sem misturar cache.
const MEMBERSHIPS: TenantMembership[] = [
  { tenant: { id: "tenant-a", name: "Empresa A", slug: "a" }, role: "ADMIN" },
  { tenant: { id: "tenant-b", name: "Empresa B", slug: "b" }, role: "ADMIN" },
];

type FakeResponse = ProductListResponse & { response: string };

let responseCount = 0;

/** Cada busca devolve uma resposta numerada, para identificar qual entrada do cache recebeu qual. */
function numberedResponse(): Promise<ProductListResponse> {
  responseCount += 1;
  return Promise.resolve({
    data: [],
    response: `resposta-${responseCount}`,
  } as unknown as FakeResponse);
}

function Probe() {
  const { activeTenantId, setActiveTenant } = useTenant();
  const { data, isLoading } = useProducts(FILTERS);

  return (
    <div>
      <span data-testid="active">{activeTenantId ?? "nenhum"}</span>
      <span data-testid="loading">{String(isLoading)}</span>
      <span data-testid="response">{(data as FakeResponse | undefined)?.response ?? "—"}</span>
      <button type="button" onClick={() => setActiveTenant("tenant-b")}>
        trocar
      </button>
    </div>
  );
}

function renderProbe() {
  // gcTime infinito: mantém no cache as entradas do tenant que deixou de ser exibido.
  const queryClient = createTestQueryClient({
    config: { defaultOptions: { queries: { retry: false, gcTime: Infinity } } },
  });

  return renderWithProviders(
    <TenantProvider>
      <Probe />
    </TenantProvider>,
    { queryClient },
  );
}

describe("TenantProvider", () => {
  beforeEach(() => {
    responseCount = 0;
    useSessionMock.mockReturnValue(
      createMockSession({
        isAuthenticated: true,
        user: { id: "user-1", email: "u@test.com", role: "ADMIN" },
      }),
    );
    vi.mocked(fetchCompanyMemberships).mockResolvedValue(MEMBERSHIPS);
    vi.mocked(productService.findAll).mockReset();
    vi.mocked(productService.findAll).mockImplementation(numberedResponse);
  });

  it("busca a empresa do usuário informando o papel dele", async () => {
    renderProbe();

    await waitFor(() => expect(screen.getByTestId("active")).toHaveTextContent("tenant-a"));
    expect(fetchCompanyMemberships).toHaveBeenCalledWith("ADMIN");
  });

  it("usa a preferência salva e só busca dados depois de resolver o tenant", async () => {
    window.localStorage.setItem(ACTIVE_TENANT_STORAGE_KEY, "tenant-b");

    renderProbe();

    // Enquanto a empresa carrega, a tela fica em loading e nada é buscado.
    expect(screen.getByTestId("loading")).toHaveTextContent("true");
    expect(productService.findAll).not.toHaveBeenCalled();

    await waitFor(() => expect(screen.getByTestId("response")).toHaveTextContent("resposta-1"));
    expect(screen.getByTestId("active")).toHaveTextContent("tenant-b");
    expect(productService.findAll).toHaveBeenCalledTimes(1);
  });

  it("troca de tenant sem refazer a query da chave anterior (achado A7)", async () => {
    const { queryClient } = renderProbe();

    await waitFor(() => expect(screen.getByTestId("response")).toHaveTextContent("resposta-1"));

    act(() => {
      screen.getByRole("button", { name: "trocar" }).click();
    });

    await waitFor(() => expect(screen.getByTestId("response")).toHaveTextContent("resposta-2"));
    expect(window.localStorage.getItem(ACTIVE_TENANT_STORAGE_KEY)).toBe("tenant-b");

    // A entrada do tenant anterior mantém a própria resposta; nada foi refeito nela.
    const cachedA = queryClient.getQueryData<FakeResponse>(
      productKeys.list(FILTERS, "pt-BR", "tenant-a"),
    );
    const cachedB = queryClient.getQueryData<FakeResponse>(
      productKeys.list(FILTERS, "pt-BR", "tenant-b"),
    );
    expect(cachedA?.response).toBe("resposta-1");
    expect(cachedB?.response).toBe("resposta-2");
    expect(productService.findAll).toHaveBeenCalledTimes(2);
  });

  it("não muda de tenant quando outra aba altera o localStorage", async () => {
    const { rerender } = renderProbe();

    await waitFor(() => expect(screen.getByTestId("active")).toHaveTextContent("tenant-a"));

    // Outra aba escolhe a Empresa B; esta aba re-renderiza por qualquer motivo.
    window.localStorage.setItem(ACTIVE_TENANT_STORAGE_KEY, "tenant-b");
    rerender(
      <TenantProvider>
        <Probe />
      </TenantProvider>,
    );

    expect(screen.getByTestId("active")).toHaveTextContent("tenant-a");
  });

  it("fica sem tenant quando a sessão termina", async () => {
    const { rerender } = renderProbe();

    await waitFor(() => expect(screen.getByTestId("active")).toHaveTextContent("tenant-a"));

    useSessionMock.mockReturnValue(createMockSession({ isAuthenticated: false }));
    rerender(
      <TenantProvider>
        <Probe />
      </TenantProvider>,
    );

    expect(screen.getByTestId("active")).toHaveTextContent("nenhum");
  });

  it("libera as telas mesmo se a busca da empresa falhar", async () => {
    vi.mocked(fetchCompanyMemberships).mockRejectedValue(new Error("falha"));

    renderProbe();

    await waitFor(() => expect(screen.getByTestId("loading")).toHaveTextContent("false"));
    expect(screen.getByTestId("active")).toHaveTextContent("nenhum");
  });
});
