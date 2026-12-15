"use client";

import { useSearchParams } from "next/navigation";
import { useCallback, useMemo } from "react";

import type { StockMovementType } from "@/features/inventory/types/stock-movement";
import {
  createDefaultStockMovementFilters,
  hasActiveStockMovementFilters,
  parseStockMovementFiltersFromSearchParams,
  type StockMovementFilters,
  stockMovementFiltersToSearchParams,
} from "@/features/inventory/types/stock-movement-filters";
import { usePathname, useRouter } from "@/i18n/routing";

type UseStockMovementFiltersOptions = {
  syncWithUrl?: boolean;
};

export function useStockMovementFilters(options: UseStockMovementFiltersOptions = {}) {
  const { syncWithUrl = true } = options;
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const urlFilters = useMemo(
    () =>
      syncWithUrl
        ? parseStockMovementFiltersFromSearchParams(searchParams)
        : createDefaultStockMovementFilters(),
    [searchParams, syncWithUrl],
  );

  const filters = urlFilters;

  const replaceFilters = useCallback(
    (next: StockMovementFilters) => {
      if (!syncWithUrl) return;

      const params = stockMovementFiltersToSearchParams(next);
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

  const setMovementType = useCallback(
    (movementType?: StockMovementType) => {
      replaceFilters({ ...urlFilters, movementType, page: 1 });
    },
    [replaceFilters, urlFilters],
  );

  const setProductId = useCallback(
    (productId?: string) => {
      replaceFilters({ ...urlFilters, productId, page: 1 });
    },
    [replaceFilters, urlFilters],
  );

  const resetFilters = useCallback(() => {
    replaceFilters(createDefaultStockMovementFilters());
  }, [replaceFilters]);

  const hasActiveFilters = useMemo(() => hasActiveStockMovementFilters(filters), [filters]);

  return {
    filters,
    setPage,
    setLimit,
    setMovementType,
    setProductId,
    resetFilters,
    hasActiveFilters,
  };
}
