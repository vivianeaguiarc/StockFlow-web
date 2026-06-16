"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";

import { showApiError, showSuccess, TOAST_MESSAGES } from "@/components/feedback/toast";
import { dashboardKeys } from "@/features/dashboard/constants/query-keys";
import { productKeys } from "@/features/products/constants/query-keys";
import { productService } from "@/features/products/services/product-service";
import type { CreateProductDTO, ProductResponse } from "@/features/products/types/product";
import { getProductErrorMessage } from "@/features/products/utils/product-error";
import type { NormalizedApiError } from "@/services/api";

export function useCreateProduct() {
  const queryClient = useQueryClient();

  return useMutation<ProductResponse, NormalizedApiError, CreateProductDTO>({
    mutationFn: (payload) => productService.create(payload),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: productKeys.all });
      void queryClient.invalidateQueries({ queryKey: dashboardKeys.all });
      showSuccess(TOAST_MESSAGES.product.created);
    },
    onError: (error) => {
      showApiError(error, getProductErrorMessage, TOAST_MESSAGES.generic.actionFailed);
    },
    retry: false,
  });
}
