"use client";

import { useSearchParams } from "next/navigation";
import { useCallback, useEffect, useMemo, useState } from "react";

import type { StockMovementType } from "@/features/inventory/types/stock-movement";
import {
  createDefaultStockMovementFilters,
  hasActiveStockMovementFilters,
  parseStockMovementFiltersFromSearchParams,
  type StockMovementFilters,
  stockMovementFiltersToSearchParams,
} from "@/features/inventory/types/stock-movement-filters";
import { useDebounce } from "@/hooks/use-debounce";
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

  const urlSearch = urlFilters.search ?? "";
  const [searchInput, setSearchInput] = useState(urlSearch);
  const [prevUrlSearch, setPrevUrlSearch] = useState(urlSearch);

  if (urlSearch !== prevUrlSearch) {
    setPrevUrlSearch(urlSearch);
    setSearchInput(urlSearch);
  }

  const debouncedSearch = useDebounce(searchInput, 300);

  useEffect(() => {
    if (!syncWithUrl) return;

    const nextSearch = debouncedSearch.trim();
    const currentSearch = searchParams.get("search") ?? "";

    if (nextSearch === currentSearch) return;

    const nextFilters: StockMovementFilters = {
      ...parseStockMovementFiltersFromSearchParams(searchParams),
      search: nextSearch || undefined,
      page: 1,
    };

    const params = stockMovementFiltersToSearchParams(nextFilters);
    const query = params.toString();
    router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
  }, [debouncedSearch, pathname, router, searchParams, syncWithUrl]);

  const filters = useMemo<StockMovementFilters>(
    () => ({
      ...urlFilters,
      search: debouncedSearch.trim() || undefined,
    }),
    [urlFilters, debouncedSearch],
  );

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

  const resetFilters = useCallback(() => {
    setSearchInput("");
    replaceFilters(createDefaultStockMovementFilters());
  }, [replaceFilters]);

  const hasActiveFilters = useMemo(() => hasActiveStockMovementFilters(filters), [filters]);

  return {
    filters,
    searchInput,
    setSearchInput,
    setPage,
    setLimit,
    setMovementType,
    resetFilters,
    hasActiveFilters,
  };
}
