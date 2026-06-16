"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";

import { productKeys } from "@/features/products/constants/query-keys";
import { productService } from "@/features/products/services/product-service";
import type { ProductListResponse } from "@/features/products/types/product";
import type { ProductFilters } from "@/features/products/types/product-filters";
import type { NormalizedApiError } from "@/services/api";

export function useProducts(filters: ProductFilters) {
  return useQuery<ProductListResponse, NormalizedApiError>({
    queryKey: productKeys.list(filters),
    queryFn: () => productService.findAll(filters),
    placeholderData: keepPreviousData,
  });
}
