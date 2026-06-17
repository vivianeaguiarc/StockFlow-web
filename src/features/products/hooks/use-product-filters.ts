"use client";

import { useSearchParams } from "next/navigation";
import { useCallback, useEffect, useMemo, useState } from "react";

import type { ProductStatus } from "@/features/products/types/product";
import {
  createDefaultProductFilters,
  hasActiveProductFilters,
  parseProductFiltersFromSearchParams,
  type ProductFilters,
  productFiltersToSearchParams,
} from "@/features/products/types/product-filters";
import { useDebounce } from "@/hooks/use-debounce";
import { usePathname, useRouter } from "@/i18n/routing";

type UseProductFiltersOptions = {
  syncWithUrl?: boolean;
};

export function useProductFilters(options: UseProductFiltersOptions = {}) {
  const { syncWithUrl = true } = options;
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const urlFilters = useMemo(
    () =>
      syncWithUrl
        ? parseProductFiltersFromSearchParams(searchParams)
        : createDefaultProductFilters(),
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

    const nextFilters: ProductFilters = {
      ...parseProductFiltersFromSearchParams(searchParams),
      search: nextSearch || undefined,
      page: 1,
    };

    const params = productFiltersToSearchParams(nextFilters);
    const query = params.toString();
    router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
  }, [debouncedSearch, pathname, router, searchParams, syncWithUrl]);

  const filters = useMemo<ProductFilters>(
    () => ({
      ...urlFilters,
      search: debouncedSearch.trim() || undefined,
    }),
    [urlFilters, debouncedSearch],
  );

  const replaceFilters = useCallback(
    (next: ProductFilters) => {
      if (!syncWithUrl) return;

      const params = productFiltersToSearchParams(next);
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
    (status?: ProductStatus) => {
      replaceFilters({ ...urlFilters, status, page: 1 });
    },
    [replaceFilters, urlFilters],
  );

  const setCategoryId = useCallback(
    (categoryId?: string) => {
      replaceFilters({
        ...urlFilters,
        categoryId: categoryId?.trim() || undefined,
        page: 1,
      });
    },
    [replaceFilters, urlFilters],
  );

  const setMinStock = useCallback(
    (minStock?: number) => {
      replaceFilters({
        ...urlFilters,
        minStock: minStock === undefined || Number.isNaN(minStock) ? undefined : minStock,
        page: 1,
      });
    },
    [replaceFilters, urlFilters],
  );

  const setMaxStock = useCallback(
    (maxStock?: number) => {
      replaceFilters({
        ...urlFilters,
        maxStock: maxStock === undefined || Number.isNaN(maxStock) ? undefined : maxStock,
        page: 1,
      });
    },
    [replaceFilters, urlFilters],
  );

  const resetFilters = useCallback(() => {
    setSearchInput("");
    replaceFilters(createDefaultProductFilters());
  }, [replaceFilters]);

  const hasActiveFilters = useMemo(() => hasActiveProductFilters(filters), [filters]);

  return {
    filters,
    searchInput,
    setSearchInput,
    setPage,
    setLimit,
    setStatus,
    setCategoryId,
    setMinStock,
    setMaxStock,
    resetFilters,
    hasActiveFilters,
  };
}
