"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { useLocale } from "next-intl";

import { categoryKeys } from "@/features/categories/constants/query-keys";
import type { CategoryListResponse } from "@/features/categories/types/category";
import type { CategoryFilters } from "@/features/categories/types/category-filters";
import { useTenant } from "@/features/tenant/hooks/use-tenant";
import { withTenantReadiness } from "@/features/tenant/utils/tenant-query";
import type { NormalizedApiError } from "@/services/api";
import { useRepositories } from "@/services/repositories";

export function useCategories(filters: CategoryFilters) {
  const locale = useLocale();
  const { categories } = useRepositories();
  const { activeTenantId, isReady } = useTenant();

  const query = useQuery<CategoryListResponse, NormalizedApiError>({
    queryKey: categoryKeys.list(filters, locale, activeTenantId),
    enabled: isReady,
    queryFn: () => categories.findAll(filters),
    placeholderData: keepPreviousData,
  });

  return withTenantReadiness(query, isReady);
}
