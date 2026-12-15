"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";

import { showApiError, showSuccess, TOAST_MESSAGES } from "@/components/feedback/toast";
import { dashboardKeys } from "@/features/dashboard/constants/query-keys";
import { recordNotificationEvent } from "@/features/notifications/utils/notification-events";
import { productKeys } from "@/features/products/constants/query-keys";
import type { CreateProductDTO, ProductResponse } from "@/features/products/types/product";
import { getProductErrorMessage } from "@/features/products/utils/product-error";
import type { NormalizedApiError } from "@/services/api";
import { useRepositories } from "@/services/repositories";

export function useCreateProduct() {
  const queryClient = useQueryClient();
  const { products } = useRepositories();

  return useMutation<ProductResponse, NormalizedApiError, CreateProductDTO>({
    mutationFn: (payload) => products.create(payload),
    onSuccess: (product) => {
      void queryClient.invalidateQueries({ queryKey: productKeys.all });
      void queryClient.invalidateQueries({ queryKey: dashboardKeys.all });
      showSuccess(TOAST_MESSAGES.product.created);
      recordNotificationEvent({
        title: "Produto criado",
        description: `${product.name} foi adicionado ao catálogo.`,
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
