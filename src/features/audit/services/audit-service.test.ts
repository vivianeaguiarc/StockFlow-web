import { beforeEach, describe, expect, it, vi } from "vitest";

import { API_PATHS } from "@/constants/api-paths";
import { auditService, buildAuditQueryParams } from "@/features/audit/services/audit-service";
import { parseAuditFiltersFromSearchParams } from "@/features/audit/types/audit-filters";
import { apiClient } from "@/services/api/api-client";
import type { components } from "@/types/api/stockflow-api";

vi.mock("@/services/api/api-client", () => ({
  apiClient: { get: vi.fn() },
}));

type Schemas = components["schemas"];

// Resposta no formato do contrato: a tipagem acusa se o spec mudar.
const LOG: Schemas["AuditLog"] = {
  id: "log-1",
  companyId: "company-1",
  userId: "user-1",
  action: "UPDATE_PRODUCT",
  entity: "Product",
  entityId: "product-1",
  metadata: null,
  oldValue: null,
  newValue: null,
  ipAddress: "127.0.0.1",
  userAgent: "vitest",
  createdAt: "2026-12-15T10:00:00.000Z",
};

const RESPONSE: Schemas["PaginatedAuditLogsResponse"] & { success: boolean; message: string } = {
  success: true,
  message: "Audit logs retrieved successfully",
  data: [LOG],
  pagination: {
    page: 1,
    limit: 10,
    totalItems: 37,
    totalPages: 4,
    hasNextPage: true,
    hasPreviousPage: false,
  },
};

describe("auditService (contrato)", () => {
  beforeEach(() => {
    vi.mocked(apiClient.get).mockReset();
  });

  it("consulta /v1/audit/logs, a rota do contrato (achado A9)", async () => {
    vi.mocked(apiClient.get).mockResolvedValue({ data: RESPONSE });

    await auditService.findAll({ page: 1, limit: 10 });

    expect(API_PATHS.audit.logs).toBe("/v1/audit/logs");
    expect(apiClient.get).toHaveBeenCalledWith("/v1/audit/logs", expect.anything());
  });

  it("interpreta a resposta paginada do contrato", async () => {
    vi.mocked(apiClient.get).mockResolvedValue({ data: RESPONSE });

    const result = await auditService.findAll({ page: 1, limit: 10 });

    expect(result.total).toBe(37);
    expect(result.totalPages).toBe(4);
    expect(result.data).toHaveLength(1);
    expect(result.data[0]).toMatchObject({ id: "log-1", entity: "PRODUCT" });
  });

  it("mantém a ação do contrato, inclusive as compostas", async () => {
    vi.mocked(apiClient.get).mockResolvedValue({ data: RESPONSE });

    const result = await auditService.findAll({ page: 1, limit: 10 });

    expect(result.data[0]?.action).toBe("UPDATE_PRODUCT");
  });

  it("traduz a entidade gravada pelo backend e usa OTHER para a desconhecida", async () => {
    vi.mocked(apiClient.get).mockResolvedValue({
      data: {
        ...RESPONSE,
        data: [
          { ...LOG, id: "a", entity: "StockMovement", action: "STOCK_ENTRY" },
          { ...LOG, id: "b", entity: "Supplier", action: "CREATE" },
          { ...LOG, id: "c", entity: "Warehouse", action: "CREATE" },
        ],
      },
    });

    const result = await auditService.findAll({ page: 1, limit: 10 });

    expect(result.data.map((log) => log.entity)).toEqual([
      "INVENTORY_MOVEMENT",
      "SUPPLIER",
      "OTHER",
    ]);
  });

  it("falha de forma explícita com ação fora do contrato", async () => {
    vi.mocked(apiClient.get).mockResolvedValue({
      data: { ...RESPONSE, data: [{ ...LOG, action: "READ" }] },
    });

    await expect(auditService.findAll({ page: 1, limit: 10 })).rejects.toThrow(
      /Log de auditoria fora do contrato da API/,
    );
  });
});

describe("buildAuditQueryParams", () => {
  it("pagina com pageSize e envia ação e entidade no formato do contrato", () => {
    expect(
      buildAuditQueryParams({
        page: 2,
        limit: 20,
        action: "STOCK_EXIT",
        entity: "INVENTORY_MOVEMENT",
      }),
    ).toEqual({
      page: 2,
      pageSize: 20,
      action: "STOCK_EXIT",
      entity: "StockMovement",
      sortBy: "createdAt",
      sortOrder: "desc",
    });
  });
});

describe("filtros de auditoria na URL", () => {
  it("descarta valores que a API recusaria (400) e filtros que ela não tem", () => {
    const filters = parseAuditFiltersFromSearchParams(
      new URLSearchParams(
        "action=READ&entity=AUTH&user=ana&startDate=2026-01-01&endDate=2026-02-01",
      ),
    );

    expect(filters).toEqual({ page: 1, limit: 10, sortBy: "createdAt", sortOrder: "desc" });
  });

  it("aceita ações compostas do contrato", () => {
    const filters = parseAuditFiltersFromSearchParams(
      new URLSearchParams("action=create_product&entity=product"),
    );

    expect(filters).toMatchObject({ action: "CREATE_PRODUCT", entity: "PRODUCT" });
  });
});
