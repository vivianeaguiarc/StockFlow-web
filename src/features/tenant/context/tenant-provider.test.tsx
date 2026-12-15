import { beforeEach, describe, expect, it, vi } from "vitest";

import { productKeys } from "@/features/products/constants/query-keys";
import { useProducts } from "@/features/products/hooks/use-products";
import { productService } from "@/features/products/services/product-service";
import type { ProductListResponse } from "@/features/products/types/product";
import type { ProductFilters } from "@/features/products/types/product-filters";
import { TenantProvider } from "@/features/tenant/context/tenant-provider";
import { useTenant } from "@/features/tenant/hooks/use-tenant";
import {
  getRequestTenantId,
  setRequestTenantId,
} from "@/features/tenant/services/tenant-request-context";
import { fetchTenantMemberships } from "@/features/tenant/services/tenant-service";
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
  fetchTenantMemberships: vi.fn(),
}));

vi.mock("@/providers/env-config-provider", () => ({
  useIsDemoAuthEnabled: () => false,
}));

vi.mock("@/features/products/services/product-service", () => ({
  productService: { findAll: vi.fn() },
}));

const FILTERS: ProductFilters = { page: 1, limit: 10 };

const MEMBERSHIPS: TenantMembership[] = [
  { tenant: { id: "tenant-a", name: "Empresa A", slug: "a" }, role: "OWNER" },
  { tenant: { id: "tenant-b", name: "Empresa B", slug: "b" }, role: "OWNER" },
];

type FakeResponse = ProductListResponse & { servedBy: string | null };

/** Simula a API: responde com o tenant que chegou no X-Tenant-Id da requisição. */
function respondWithRequestTenant(): Promise<ProductListResponse> {
  const response = { data: [], servedBy: getRequestTenantId() } as unknown as FakeResponse;
  return Promise.resolve(response);
}

function Probe() {
  const { activeTenantId, setActiveTenant } = useTenant();
  const { data, isLoading } = useProducts(FILTERS);

  return (
    <div>
      <span data-testid="active">{activeTenantId ?? "nenhum"}</span>
      <span data-testid="loading">{String(isLoading)}</span>
      <span data-testid="served-by">{(data as FakeResponse | undefined)?.servedBy ?? "—"}</span>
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
    setRequestTenantId(null);
    useSessionMock.mockReturnValue(
      createMockSession({ isAuthenticated: true, user: { id: "1", email: "u@test.com" } }),
    );
    vi.mocked(fetchTenantMemberships).mockResolvedValue(MEMBERSHIPS);
    vi.mocked(productService.findAll).mockReset();
    vi.mocked(productService.findAll).mockImplementation(respondWithRequestTenant);
  });

  it("usa a preferência salva e só busca dados depois de resolver o tenant", async () => {
    window.localStorage.setItem(ACTIVE_TENANT_STORAGE_KEY, "tenant-b");

    renderProbe();

    // Enquanto as memberships carregam, a tela fica em loading e nada é buscado.
    expect(screen.getByTestId("loading")).toHaveTextContent("true");
    expect(productService.findAll).not.toHaveBeenCalled();

    await waitFor(() => expect(screen.getByTestId("served-by")).toHaveTextContent("tenant-b"));
    expect(screen.getByTestId("active")).toHaveTextContent("tenant-b");
    expect(getRequestTenantId()).toBe("tenant-b");
    expect(productService.findAll).toHaveBeenCalledTimes(1);
  });

  it("troca de tenant sem misturar dados no cache (achado A7)", async () => {
    const { queryClient } = renderProbe();

    await waitFor(() => expect(screen.getByTestId("served-by")).toHaveTextContent("tenant-a"));

    act(() => {
      screen.getByRole("button", { name: "trocar" }).click();
    });

    await waitFor(() => expect(screen.getByTestId("served-by")).toHaveTextContent("tenant-b"));
    expect(getRequestTenantId()).toBe("tenant-b");
    expect(window.localStorage.getItem(ACTIVE_TENANT_STORAGE_KEY)).toBe("tenant-b");

    // Cada entrada do cache contém apenas dados atendidos pelo próprio tenant.
    const cachedA = queryClient.getQueryData<FakeResponse>(
      productKeys.list(FILTERS, "pt-BR", "tenant-a"),
    );
    const cachedB = queryClient.getQueryData<FakeResponse>(
      productKeys.list(FILTERS, "pt-BR", "tenant-b"),
    );
    expect(cachedA?.servedBy).toBe("tenant-a");
    expect(cachedB?.servedBy).toBe("tenant-b");
    expect(productService.findAll).toHaveBeenCalledTimes(2);
  });

  it("não muda de tenant quando outra aba altera o localStorage (achado S1)", async () => {
    const { rerender } = renderProbe();

    await waitFor(() => expect(screen.getByTestId("served-by")).toHaveTextContent("tenant-a"));

    // Outra aba escolhe a Empresa B; esta aba re-renderiza por qualquer motivo.
    window.localStorage.setItem(ACTIVE_TENANT_STORAGE_KEY, "tenant-b");
    rerender(
      <TenantProvider>
        <Probe />
      </TenantProvider>,
    );

    expect(screen.getByTestId("active")).toHaveTextContent("tenant-a");
    expect(getRequestTenantId()).toBe("tenant-a");
  });

  it("limpa o tenant das requisições quando a sessão termina", async () => {
    const { rerender } = renderProbe();

    await waitFor(() => expect(getRequestTenantId()).toBe("tenant-a"));

    useSessionMock.mockReturnValue(createMockSession({ isAuthenticated: false }));
    rerender(
      <TenantProvider>
        <Probe />
      </TenantProvider>,
    );

    expect(screen.getByTestId("active")).toHaveTextContent("nenhum");
    expect(getRequestTenantId()).toBeNull();
  });
});
