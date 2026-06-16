"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";

import { auditKeys } from "@/features/audit/constants/query-keys";
import { auditService } from "@/features/audit/services/audit-service";
import type { AuditLogResponse } from "@/features/audit/types/audit";
import type { AuditFilters } from "@/features/audit/types/audit-filters";
import type { NormalizedApiError } from "@/services/api";

export function useAuditLogs(filters: AuditFilters) {
  return useQuery<AuditLogResponse, NormalizedApiError>({
    queryKey: auditKeys.list(filters),
    queryFn: () => auditService.findAll(filters),
    placeholderData: keepPreviousData,
  });
}
