import type { AuditFilters } from "@/features/audit/types/audit-filters";
import { serializeAuditFilters } from "@/features/audit/types/audit-filters";

export const auditKeys = {
  all: ["audit"] as const,
  list: (filters: AuditFilters, locale: string, tenantId?: string | null) =>
    [...auditKeys.all, serializeAuditFilters(filters), locale, tenantId ?? "default"] as const,
};
