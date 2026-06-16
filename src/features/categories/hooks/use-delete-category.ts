"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";

import { categoryKeys } from "@/features/categories/constants/query-keys";
import { categoryService } from "@/features/categories/services/category-service";
import { dashboardKeys } from "@/features/dashboard/constants/query-keys";
import type { NormalizedApiError } from "@/services/api";

export function useDeleteCategory() {
  const queryClient = useQueryClient();

  return useMutation<void, NormalizedApiError, string>({
    mutationFn: (id) => categoryService.delete(id),
    onSuccess: (_, id) => {
      void queryClient.invalidateQueries({ queryKey: categoryKeys.all });
      void queryClient.invalidateQueries({ queryKey: categoryKeys.detail(id) });
      void queryClient.invalidateQueries({ queryKey: dashboardKeys.all });
    },
    retry: false,
  });
}
