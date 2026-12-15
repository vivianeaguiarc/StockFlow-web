import { API_PATHS } from "@/constants/api-paths";
import type { AuditLogResponse } from "@/features/audit/types/audit";
import type { AuditFilters } from "@/features/audit/types/audit-filters";
import { AUDIT_ENTITY_TO_API, normalizeAuditLog } from "@/features/audit/utils/audit-normalizer";
import { apiClient, normalizePaginatedList } from "@/services/api";
import type { paths } from "@/types/api/stockflow-api";

type ApiListAuditLogsQuery = NonNullable<paths["/api/v1/audit/logs"]["get"]["parameters"]["query"]>;

export function buildAuditQueryParams(filters?: AuditFilters): ApiListAuditLogsQuery {
  if (!filters) return {};

  const params: ApiListAuditLogsQuery = {
    page: filters.page,
    // Auditoria pagina com `pageSize`, como categorias (produtos e movimentações usam `limit`).
    pageSize: filters.limit,
  };

  if (filters.action) params.action = filters.action;
  if (filters.entity) params.entity = AUDIT_ENTITY_TO_API[filters.entity];

  return params;
}

function normalizeAuditLogList(data: unknown, filters?: AuditFilters): AuditLogResponse {
  return normalizePaginatedList(data, normalizeAuditLog, {
    filters,
    listKeys: ["data"],
    errorLabel: "logs de auditoria",
  });
}

export const auditService = {
  async findAll(filters?: AuditFilters): Promise<AuditLogResponse> {
    const { data } = await apiClient.get(API_PATHS.audit.logs, {
      params: buildAuditQueryParams(filters),
    });

    return normalizeAuditLogList(data, filters);
  },
};
