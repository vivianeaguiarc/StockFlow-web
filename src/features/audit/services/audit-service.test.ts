import { beforeEach, describe, expect, it, vi } from "vitest";

import { API_PATHS } from "@/constants/api-paths";
import { auditService } from "@/features/audit/services/audit-service";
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
  entity: "products",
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

    await auditService.findAll({ page: 1, limit: 10 } as never);

    expect(API_PATHS.audit.logs).toBe("/v1/audit/logs");
    expect(apiClient.get).toHaveBeenCalledWith("/v1/audit/logs", expect.anything());
  });

  it("interpreta a resposta paginada do contrato", async () => {
    vi.mocked(apiClient.get).mockResolvedValue({ data: RESPONSE });

    const result = await auditService.findAll({ page: 1, limit: 10 } as never);

    expect(result.total).toBe(37);
    expect(result.totalPages).toBe(4);
    expect(result.data).toHaveLength(1);
    expect(result.data[0]).toMatchObject({ id: "log-1", entity: "PRODUCT" });
  });

  it("mostra ações compostas do backend como OTHER (comportamento atual — divergência de contrato, T-07d)", async () => {
    vi.mocked(apiClient.get).mockResolvedValue({ data: RESPONSE });

    const result = await auditService.findAll({ page: 1, limit: 10 } as never);

    expect(result.data[0]?.action).toBe("OTHER");
  });
});
