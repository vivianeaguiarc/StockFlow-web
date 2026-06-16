"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";

import { categoryKeys } from "@/features/categories/constants/query-keys";
import { categoryService } from "@/features/categories/services/category-service";
import type { CategoryResponse, CreateCategoryDTO } from "@/features/categories/types/category";
import { dashboardKeys } from "@/features/dashboard/constants/query-keys";
import type { NormalizedApiError } from "@/services/api";

export function useCreateCategory() {
  const queryClient = useQueryClient();

  return useMutation<CategoryResponse, NormalizedApiError, CreateCategoryDTO>({
    mutationFn: (payload) => categoryService.create(payload),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: categoryKeys.all });
      void queryClient.invalidateQueries({ queryKey: dashboardKeys.all });
    },
    retry: false,
  });
}
