"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";

import { showApiError, showSuccess, TOAST_MESSAGES } from "@/components/feedback/toast";
import { categoryKeys } from "@/features/categories/constants/query-keys";
import type { CategoryResponse, CreateCategoryDTO } from "@/features/categories/types/category";
import { getCategoryErrorMessage } from "@/features/categories/utils/category-error";
import { dashboardKeys } from "@/features/dashboard/constants/query-keys";
import { recordNotificationEvent } from "@/features/notifications/utils/notification-events";
import type { NormalizedApiError } from "@/services/api";
import { useRepositories } from "@/services/repositories";

export function useCreateCategory() {
  const queryClient = useQueryClient();
  const { categories } = useRepositories();

  return useMutation<CategoryResponse, NormalizedApiError, CreateCategoryDTO>({
    mutationFn: (payload) => categories.create(payload),
    onSuccess: (category) => {
      void queryClient.invalidateQueries({ queryKey: categoryKeys.all });
      void queryClient.invalidateQueries({ queryKey: dashboardKeys.all });
      showSuccess(TOAST_MESSAGES.category.created);
      recordNotificationEvent({
        title: "Categoria criada",
        description: `${category.name} está disponível no catálogo.`,
        type: "SUCCESS",
        priority: "MEDIUM",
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
