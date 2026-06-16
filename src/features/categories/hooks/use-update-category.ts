"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";

import { categoryKeys } from "@/features/categories/constants/query-keys";
import { categoryService } from "@/features/categories/services/category-service";
import type { CategoryResponse, UpdateCategoryDTO } from "@/features/categories/types/category";
import { dashboardKeys } from "@/features/dashboard/constants/query-keys";
import type { NormalizedApiError } from "@/services/api";

type UpdateCategoryVariables = {
  id: string;
  payload: UpdateCategoryDTO;
};

export function useUpdateCategory() {
  const queryClient = useQueryClient();

  return useMutation<CategoryResponse, NormalizedApiError, UpdateCategoryVariables>({
    mutationFn: ({ id, payload }) => categoryService.update(id, payload),
    onSuccess: (_, { id }) => {
      void queryClient.invalidateQueries({ queryKey: categoryKeys.all });
      void queryClient.invalidateQueries({ queryKey: categoryKeys.detail(id) });
      void queryClient.invalidateQueries({ queryKey: dashboardKeys.all });
    },
    retry: false,
  });
}
