"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";

import { dashboardKeys } from "@/features/dashboard/constants/query-keys";
import { productKeys } from "@/features/products/constants/query-keys";
import { productService } from "@/features/products/services/product-service";
import type { ProductResponse, UpdateProductDTO } from "@/features/products/types/product";
import type { NormalizedApiError } from "@/services/api";

type UpdateProductVariables = {
  id: string;
  payload: UpdateProductDTO;
};

export function useUpdateProduct() {
  const queryClient = useQueryClient();

  return useMutation<ProductResponse, NormalizedApiError, UpdateProductVariables>({
    mutationFn: ({ id, payload }) => productService.update(id, payload),
    onSuccess: (_, { id }) => {
      void queryClient.invalidateQueries({ queryKey: productKeys.all });
      void queryClient.invalidateQueries({ queryKey: productKeys.detail(id) });
      void queryClient.invalidateQueries({ queryKey: dashboardKeys.all });
    },
    retry: false,
  });
}
