"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";

import { categoryKeys } from "@/features/categories/constants/query-keys";
import { categoryService } from "@/features/categories/services/category-service";
import type { CategoryListResponse } from "@/features/categories/types/category";
import type { CategoryFilters } from "@/features/categories/types/category-filters";
import type { NormalizedApiError } from "@/services/api";

export function useCategories(filters: CategoryFilters) {
  return useQuery<CategoryListResponse, NormalizedApiError>({
    queryKey: categoryKeys.list(filters),
    queryFn: () => categoryService.findAll(filters),
    placeholderData: keepPreviousData,
  });
}
