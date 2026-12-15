"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";

import { showApiError, showSuccess, TOAST_MESSAGES } from "@/components/feedback/toast";
import { categoryKeys } from "@/features/categories/constants/query-keys";
import { getCategoryErrorMessage } from "@/features/categories/utils/category-error";
import { dashboardKeys } from "@/features/dashboard/constants/query-keys";
import { recordNotificationEvent } from "@/features/notifications/utils/notification-events";
import type { NormalizedApiError } from "@/services/api";
import { useRepositories } from "@/services/repositories";

export function useDeleteCategory() {
  const queryClient = useQueryClient();
  const { categories } = useRepositories();

  return useMutation<void, NormalizedApiError, string>({
    mutationFn: (id) => categories.delete(id),
    onSuccess: (_, id) => {
      void queryClient.invalidateQueries({ queryKey: categoryKeys.all });
      void queryClient.invalidateQueries({ queryKey: categoryKeys.detail(id) });
      void queryClient.invalidateQueries({ queryKey: dashboardKeys.all });
      showSuccess(TOAST_MESSAGES.category.deleted);
      recordNotificationEvent({
        title: "Categoria removida",
        description: "Uma categoria foi excluída do sistema.",
        type: "WARNING",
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
