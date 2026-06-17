"use client";

import { useSearchParams } from "next/navigation";
import { useCallback, useEffect, useMemo, useState } from "react";

import type { AuditAction, AuditEntity } from "@/features/audit/types/audit";
import {
  type AuditFilters,
  auditFiltersToSearchParams,
  createDefaultAuditFilters,
  hasActiveAuditFilters,
  parseAuditFiltersFromSearchParams,
} from "@/features/audit/types/audit-filters";
import { useDebounce } from "@/hooks/use-debounce";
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

  const urlUser = urlFilters.user ?? "";
  const [userInput, setUserInput] = useState(urlUser);
  const [prevUrlUser, setPrevUrlUser] = useState(urlUser);

  if (urlUser !== prevUrlUser) {
    setPrevUrlUser(urlUser);
    setUserInput(urlUser);
  }

  const debouncedUser = useDebounce(userInput, 300);

  useEffect(() => {
    if (!syncWithUrl) return;

    const nextUser = debouncedUser.trim();
    const currentUser = searchParams.get("user") ?? "";

    if (nextUser === currentUser) return;

    const nextFilters: AuditFilters = {
      ...parseAuditFiltersFromSearchParams(searchParams),
      user: nextUser || undefined,
      page: 1,
    };

    const params = auditFiltersToSearchParams(nextFilters);
    const query = params.toString();
    router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
  }, [debouncedUser, pathname, router, searchParams, syncWithUrl]);

  const filters = useMemo<AuditFilters>(
    () => ({
      ...urlFilters,
      user: debouncedUser.trim() || undefined,
    }),
    [urlFilters, debouncedUser],
  );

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
    (entity?: AuditEntity) => {
      replaceFilters({ ...urlFilters, entity, page: 1 });
    },
    [replaceFilters, urlFilters],
  );

  const setStartDate = useCallback(
    (startDate?: string) => {
      replaceFilters({ ...urlFilters, startDate: startDate || undefined, page: 1 });
    },
    [replaceFilters, urlFilters],
  );

  const setEndDate = useCallback(
    (endDate?: string) => {
      replaceFilters({ ...urlFilters, endDate: endDate || undefined, page: 1 });
    },
    [replaceFilters, urlFilters],
  );

  const resetFilters = useCallback(() => {
    setUserInput("");
    replaceFilters(createDefaultAuditFilters());
  }, [replaceFilters]);

  const hasActiveFilters = useMemo(() => hasActiveAuditFilters(filters), [filters]);

  return {
    filters,
    userInput,
    setUserInput,
    setPage,
    setLimit,
    setAction,
    setEntity,
    setStartDate,
    setEndDate,
    resetFilters,
    hasActiveFilters,
  };
}
