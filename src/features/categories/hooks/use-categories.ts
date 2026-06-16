"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";

import { getDemoCategories } from "@/demo";
import { shouldUseDemoData } from "@/demo/is-demo-enabled";
import { categoryKeys } from "@/features/categories/constants/query-keys";
import { categoryService } from "@/features/categories/services/category-service";
import type { CategoryListResponse } from "@/features/categories/types/category";
import type { CategoryFilters } from "@/features/categories/types/category-filters";
import { useIsDemoAuthEnabled } from "@/providers/env-config-provider";
import type { NormalizedApiError } from "@/services/api";

export function useCategories(filters: CategoryFilters) {
  const isDemoAuthEnabled = useIsDemoAuthEnabled();

  return useQuery<CategoryListResponse, NormalizedApiError>({
    queryKey: categoryKeys.list(filters),
    queryFn: () => {
      if (shouldUseDemoData(isDemoAuthEnabled)) {
        return Promise.resolve(getDemoCategories(filters));
      }

      return categoryService.findAll(filters);
    },
    placeholderData: keepPreviousData,
  });
}
