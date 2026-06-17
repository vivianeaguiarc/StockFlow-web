"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";

import { showApiError, showSuccess, TOAST_MESSAGES } from "@/components/feedback/toast";
import { dashboardKeys } from "@/features/dashboard/constants/query-keys";
import { recordNotificationEvent } from "@/features/notifications/utils/notification-events";
import { productKeys } from "@/features/products/constants/query-keys";
import { productService } from "@/features/products/services/product-service";
import type { ProductResponse, UpdateProductDTO } from "@/features/products/types/product";
import { getProductErrorMessage } from "@/features/products/utils/product-error";
import type { NormalizedApiError } from "@/services/api";

type UpdateProductVariables = {
  id: string;
  payload: UpdateProductDTO;
};

export function useUpdateProduct() {
  const queryClient = useQueryClient();

  return useMutation<ProductResponse, NormalizedApiError, UpdateProductVariables>({
    mutationFn: ({ id, payload }) => productService.update(id, payload),
    onSuccess: (product, { id }) => {
      void queryClient.invalidateQueries({ queryKey: productKeys.all });
      void queryClient.invalidateQueries({ queryKey: productKeys.detail(id) });
      void queryClient.invalidateQueries({ queryKey: dashboardKeys.all });
      showSuccess(TOAST_MESSAGES.product.updated);
      recordNotificationEvent({
        title: "Produto atualizado",
        description: `${product.name} teve seus dados revisados.`,
        type: "SUCCESS",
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
