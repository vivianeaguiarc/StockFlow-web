"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";

import { productKeys } from "@/features/products/constants/query-keys";
import { productService } from "@/features/products/services/product-service";
import type { NormalizedApiError } from "@/services/api";

export function useDeleteProduct() {
  const queryClient = useQueryClient();

  return useMutation<void, NormalizedApiError, string>({
    mutationFn: (id) => productService.delete(id),
    onSuccess: (_, id) => {
      void queryClient.invalidateQueries({ queryKey: productKeys.lists() });
      void queryClient.invalidateQueries({ queryKey: productKeys.detail(id) });
    },
    retry: false,
  });
}
