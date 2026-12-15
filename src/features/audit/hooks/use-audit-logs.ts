"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { useLocale } from "next-intl";

import { auditKeys } from "@/features/audit/constants/query-keys";
import type { AuditLogResponse } from "@/features/audit/types/audit";
import type { AuditFilters } from "@/features/audit/types/audit-filters";
import { useTenant } from "@/features/tenant/hooks/use-tenant";
import { withTenantReadiness } from "@/features/tenant/utils/tenant-query";
import type { NormalizedApiError } from "@/services/api";
import { useRepositories } from "@/services/repositories";

export function useAuditLogs(filters: AuditFilters) {
  const locale = useLocale();
  const { audit } = useRepositories();
  const { activeTenantId, isReady } = useTenant();

  const query = useQuery<AuditLogResponse, NormalizedApiError>({
    queryKey: auditKeys.list(filters, locale, activeTenantId),
    enabled: isReady,
    queryFn: () => audit.findAll(filters),
    placeholderData: keepPreviousData,
  });

  return withTenantReadiness(query, isReady);
}
