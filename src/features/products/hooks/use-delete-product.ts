"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";

import { showApiError, showSuccess, TOAST_MESSAGES } from "@/components/feedback/toast";
import { dashboardKeys } from "@/features/dashboard/constants/query-keys";
import { recordNotificationEvent } from "@/features/notifications/utils/notification-events";
import { productKeys } from "@/features/products/constants/query-keys";
import { productService } from "@/features/products/services/product-service";
import { getProductErrorMessage } from "@/features/products/utils/product-error";
import type { NormalizedApiError } from "@/services/api";

export function useDeleteProduct() {
  const queryClient = useQueryClient();

  return useMutation<void, NormalizedApiError, string>({
    mutationFn: (id) => productService.delete(id),
    onSuccess: (_, id) => {
      void queryClient.invalidateQueries({ queryKey: productKeys.all });
      void queryClient.invalidateQueries({ queryKey: productKeys.detail(id) });
      void queryClient.invalidateQueries({ queryKey: dashboardKeys.all });
      showSuccess(TOAST_MESSAGES.product.deleted);
      recordNotificationEvent({
        title: "Produto removido",
        description: "Um item foi removido do catálogo.",
        type: "WARNING",
        priority: "MEDIUM",
        source: "products",
        href: "/products",
      });
    },
    onError: (error) => {
      showApiError(error, getProductErrorMessage, TOAST_MESSAGES.generic.actionFailed);
    },
    retry: false,
  });
}
