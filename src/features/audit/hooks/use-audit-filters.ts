"use client";

import { useSearchParams } from "next/navigation";
import { useCallback, useMemo } from "react";

import type { AuditAction } from "@/features/audit/types/audit";
import {
  type AuditFilters,
  auditFiltersToSearchParams,
  createDefaultAuditFilters,
  hasActiveAuditFilters,
  parseAuditFiltersFromSearchParams,
} from "@/features/audit/types/audit-filters";
import { usePathname, useRouter } from "@/i18n/routing";

type UseAuditFiltersOptions = {
  syncWithUrl?: boolean;
};

export function useAuditFilters(options: UseAuditFiltersOptions = {}) {
  const { syncWithUrl = true } = options;
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const urlFilters = useMemo(
    () =>
      syncWithUrl ? parseAuditFiltersFromSearchParams(searchParams) : createDefaultAuditFilters(),
    [searchParams, syncWithUrl],
  );

  const filters = urlFilters;

  const replaceFilters = useCallback(
    (next: AuditFilters) => {
      if (!syncWithUrl) return;

      const params = auditFiltersToSearchParams(next);
      const query = params.toString();
      router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
    },
    [pathname, router, syncWithUrl],
  );

  const setPage = useCallback(
    (page: number) => {
      replaceFilters({ ...urlFilters, page: Math.max(1, page) });
    },
    [replaceFilters, urlFilters],
  );

  const setLimit = useCallback(
    (limit: number) => {
      replaceFilters({ ...urlFilters, limit, page: 1 });
    },
    [replaceFilters, urlFilters],
  );

  const setAction = useCallback(
    (action?: AuditAction) => {
      replaceFilters({ ...urlFilters, action, page: 1 });
    },
    [replaceFilters, urlFilters],
  );

  const setEntity = useCallback(
    (entity?: AuditFilters["entity"]) => {
      replaceFilters({ ...urlFilters, entity, page: 1 });
    },
    [replaceFilters, urlFilters],
  );

  const resetFilters = useCallback(() => {
    replaceFilters(createDefaultAuditFilters());
  }, [replaceFilters]);

  const hasActiveFilters = useMemo(() => hasActiveAuditFilters(filters), [filters]);

  return {
    filters,
    setPage,
    setLimit,
    setAction,
    setEntity,
    resetFilters,
    hasActiveFilters,
  };
}
