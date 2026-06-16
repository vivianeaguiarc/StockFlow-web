import { API_PATHS } from "@/constants/api-paths";
import type { AuditLogResponse } from "@/features/audit/types/audit";
import type { AuditFilters } from "@/features/audit/types/audit-filters";
import { normalizeAuditLog } from "@/features/audit/utils/audit-normalizer";
import { apiClient, normalizePaginatedList } from "@/services/api";

function buildAuditQueryParams(filters?: AuditFilters): Record<string, string | number> {
  if (!filters) return {};

  const params: Record<string, string | number> = {
    page: filters.page,
    limit: filters.limit,
  };

  if (filters.action) params.action = filters.action;
  if (filters.entity) params.entity = filters.entity;
  if (filters.user?.trim()) params.user = filters.user.trim();
  if (filters.startDate) params.startDate = filters.startDate;
  if (filters.endDate) params.endDate = filters.endDate;

  return params;
}

function normalizeAuditLogList(data: unknown, filters?: AuditFilters): AuditLogResponse {
  return normalizePaginatedList(data, normalizeAuditLog, {
    filters,
    listKeys: ["data", "items", "content", "logs", "auditLogs"],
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
