"use client";

import { useQuery } from "@tanstack/react-query";

import { productKeys } from "@/features/products/constants/query-keys";
import { productService } from "@/features/products/services/product-service";
import type { ProductListResponse } from "@/features/products/types/product";
import type { NormalizedApiError } from "@/services/api";

export function useProducts() {
  return useQuery<ProductListResponse, NormalizedApiError>({
    queryKey: productKeys.list(),
    queryFn: () => productService.findAll(),
  });
}
