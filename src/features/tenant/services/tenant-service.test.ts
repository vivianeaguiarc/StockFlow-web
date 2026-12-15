import { beforeEach, describe, expect, it, vi } from "vitest";

import { API_PATHS } from "@/constants/api-paths";
import { fetchCompanyMemberships } from "@/features/tenant/services/tenant-service";
import { apiClient } from "@/services/api/api-client";

vi.mock("@/services/api/api-client", () => ({
  apiClient: { get: vi.fn() },
}));

const COMPANY = {
  id: "company-1",
  name: "Empresa Teste",
  document: null,
  email: "contato@empresa.test",
  phone: null,
  active: true,
};

describe("fetchCompanyMemberships", () => {
  beforeEach(() => {
    vi.mocked(apiClient.get).mockReset();
  });

  it("consulta /companies/me e devolve a empresa como único vínculo", async () => {
    vi.mocked(apiClient.get).mockResolvedValue({
      data: { success: true, message: "ok", data: COMPANY },
    });

    const memberships = await fetchCompanyMemberships("ADMIN");

    expect(apiClient.get).toHaveBeenCalledWith(API_PATHS.companies.me);
    expect(memberships).toEqual([
      { tenant: { id: "company-1", name: "Empresa Teste", slug: "company-1" }, role: "ADMIN" },
    ]);
  });

  it.each([["MANAGER"], ["USER"], [undefined]])("mapeia o papel %s para MEMBER", async (role) => {
    vi.mocked(apiClient.get).mockResolvedValue({ data: { data: COMPANY } });

    const [membership] = await fetchCompanyMemberships(role);

    expect(membership?.role).toBe("MEMBER");
  });

  it("propaga erros da API em vez de devolver lista vazia", async () => {
    const error = { status: 500, message: "Erro interno" };
    vi.mocked(apiClient.get).mockRejectedValue(error);

    await expect(fetchCompanyMemberships("ADMIN")).rejects.toBe(error);
  });

  it("rejeita resposta sem id ou nome", async () => {
    vi.mocked(apiClient.get).mockResolvedValue({ data: { data: { id: "company-1" } } });

    await expect(fetchCompanyMemberships("ADMIN")).rejects.toThrow(
      "Resposta inválida de /companies/me.",
    );
  });
});
