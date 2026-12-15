"use client";

import { useSearchParams } from "next/navigation";
import { useCallback, useEffect, useMemo, useState } from "react";

import type { CategoryStatus } from "@/features/categories/types/category";
import {
  type CategoryFilters,
  categoryFiltersToSearchParams,
  type CategorySortField,
  createDefaultCategoryFilters,
  hasActiveCategoryFilters,
  parseCategoryFiltersFromSearchParams,
} from "@/features/categories/types/category-filters";
import { useDebounce } from "@/hooks/use-debounce";
import { usePathname, useRouter } from "@/i18n/routing";
import type { ListSort } from "@/utils/list-sort";

type UseCategoryFiltersOptions = {
  syncWithUrl?: boolean;
};

export function useCategoryFilters(options: UseCategoryFiltersOptions = {}) {
  const { syncWithUrl = true } = options;
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const urlFilters = useMemo(
    () =>
      syncWithUrl
        ? parseCategoryFiltersFromSearchParams(searchParams)
        : createDefaultCategoryFilters(),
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

    const nextFilters: CategoryFilters = {
      ...parseCategoryFiltersFromSearchParams(searchParams),
      search: nextSearch || undefined,
      page: 1,
    };

    const params = categoryFiltersToSearchParams(nextFilters);
    const query = params.toString();
    router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
  }, [debouncedSearch, pathname, router, searchParams, syncWithUrl]);

  const filters = useMemo<CategoryFilters>(
    () => ({
      ...urlFilters,
      search: debouncedSearch.trim() || undefined,
    }),
    [urlFilters, debouncedSearch],
  );

  const replaceFilters = useCallback(
    (next: CategoryFilters) => {
      if (!syncWithUrl) return;

      const params = categoryFiltersToSearchParams(next);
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

  const setStatus = useCallback(
    (status?: CategoryStatus) => {
      replaceFilters({ ...urlFilters, status, page: 1 });
    },
    [replaceFilters, urlFilters],
  );

  const setSort = useCallback(
    (sort: ListSort<CategorySortField>) => {
      replaceFilters({ ...urlFilters, ...sort, page: 1 });
    },
    [replaceFilters, urlFilters],
  );

  // Limpar filtros mantém a ordenação escolhida: ela não é um filtro.
  const resetFilters = useCallback(() => {
    setSearchInput("");
    replaceFilters({
      ...createDefaultCategoryFilters(),
      sortBy: urlFilters.sortBy,
      sortOrder: urlFilters.sortOrder,
    });
  }, [replaceFilters, urlFilters.sortBy, urlFilters.sortOrder]);

  const hasActiveFilters = useMemo(() => hasActiveCategoryFilters(filters), [filters]);

  return {
    filters,
    searchInput,
    setSearchInput,
    setPage,
    setLimit,
    setStatus,
    setSort,
    resetFilters,
    hasActiveFilters,
  };
}
