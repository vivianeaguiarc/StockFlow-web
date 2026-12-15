"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";

import { showApiError, showSuccess, TOAST_MESSAGES } from "@/components/feedback/toast";
import { categoryKeys } from "@/features/categories/constants/query-keys";
import type { CategoryResponse, UpdateCategoryDTO } from "@/features/categories/types/category";
import { getCategoryErrorMessage } from "@/features/categories/utils/category-error";
import { dashboardKeys } from "@/features/dashboard/constants/query-keys";
import { recordNotificationEvent } from "@/features/notifications/utils/notification-events";
import type { NormalizedApiError } from "@/services/api";
import { useRepositories } from "@/services/repositories";

type UpdateCategoryVariables = {
  id: string;
  payload: UpdateCategoryDTO;
};

export function useUpdateCategory() {
  const queryClient = useQueryClient();
  const { categories } = useRepositories();

  return useMutation<CategoryResponse, NormalizedApiError, UpdateCategoryVariables>({
    mutationFn: ({ id, payload }) => categories.update(id, payload),
    onSuccess: (category, { id }) => {
      void queryClient.invalidateQueries({ queryKey: categoryKeys.all });
      void queryClient.invalidateQueries({ queryKey: categoryKeys.detail(id) });
      void queryClient.invalidateQueries({ queryKey: dashboardKeys.all });
      showSuccess(TOAST_MESSAGES.category.updated);
      recordNotificationEvent({
        title: "Categoria atualizada",
        description: `${category.name} teve seus dados alterados.`,
        type: "SUCCESS",
        priority: "LOW",
        source: "categories",
        href: "/categories",
      });
    },
    onError: (error) => {
      showApiError(error, getCategoryErrorMessage, TOAST_MESSAGES.generic.actionFailed);
    },
    retry: false,
  });
}
