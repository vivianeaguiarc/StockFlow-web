"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { useLocale } from "next-intl";

import { getDemoProducts } from "@/demo";
import { shouldUseDemoData } from "@/demo/is-demo-enabled";
import { productKeys } from "@/features/products/constants/query-keys";
import { productService } from "@/features/products/services/product-service";
import type { ProductListResponse } from "@/features/products/types/product";
import type { ProductFilters } from "@/features/products/types/product-filters";
import { useIsDemoAuthEnabled } from "@/providers/env-config-provider";
import type { NormalizedApiError } from "@/services/api";

export function useProducts(filters: ProductFilters) {
  const locale = useLocale();
  const isDemoAuthEnabled = useIsDemoAuthEnabled();

  return useQuery<ProductListResponse, NormalizedApiError>({
    queryKey: productKeys.list(filters, locale),
    queryFn: () => {
      if (shouldUseDemoData(isDemoAuthEnabled)) {
        return Promise.resolve(getDemoProducts(filters, locale));
      }

      return productService.findAll(filters);
    },
    placeholderData: keepPreviousData,
  });
}
