"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { useLocale } from "next-intl";

import { getDemoAuditLogs } from "@/demo";
import { shouldUseDemoData } from "@/demo/is-demo-enabled";
import { auditKeys } from "@/features/audit/constants/query-keys";
import { auditService } from "@/features/audit/services/audit-service";
import type { AuditLogResponse } from "@/features/audit/types/audit";
import type { AuditFilters } from "@/features/audit/types/audit-filters";
import { useTenant } from "@/features/tenant/hooks/use-tenant";
import { withTenantReadiness } from "@/features/tenant/utils/tenant-query";
import { useIsDemoAuthEnabled } from "@/providers/env-config-provider";
import type { NormalizedApiError } from "@/services/api";

export function useAuditLogs(filters: AuditFilters) {
  const locale = useLocale();
  const isDemoAuthEnabled = useIsDemoAuthEnabled();
  const { activeTenantId, isReady } = useTenant();

  const query = useQuery<AuditLogResponse, NormalizedApiError>({
    queryKey: auditKeys.list(filters, locale, activeTenantId),
    enabled: isReady,
    queryFn: () => {
      if (shouldUseDemoData(isDemoAuthEnabled)) {
        return Promise.resolve(getDemoAuditLogs(filters, locale, activeTenantId ?? undefined));
      }

      return auditService.findAll(filters);
    },
    placeholderData: keepPreviousData,
  });

  return withTenantReadiness(query, isReady);
}
