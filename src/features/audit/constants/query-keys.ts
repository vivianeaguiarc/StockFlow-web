import type { AuditFilters } from "@/features/audit/types/audit-filters";
import { serializeAuditFilters } from "@/features/audit/types/audit-filters";

export const auditKeys = {
  all: ["audit"] as const,
  list: (filters: AuditFilters, locale: string) =>
    [...auditKeys.all, serializeAuditFilters(filters), locale] as const,
};
