"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { useLocale } from "next-intl";

import { getDemoProducts } from "@/demo";
import { shouldUseDemoData } from "@/demo/is-demo-enabled";
import { productKeys } from "@/features/products/constants/query-keys";
import { productService } from "@/features/products/services/product-service";
import type { ProductListResponse } from "@/features/products/types/product";
import type { ProductFilters } from "@/features/products/types/product-filters";
import { useTenant } from "@/features/tenant/hooks/use-tenant";
import { withTenantReadiness } from "@/features/tenant/utils/tenant-query";
import { useIsDemoAuthEnabled } from "@/providers/env-config-provider";
import type { NormalizedApiError } from "@/services/api";

export function useProducts(filters: ProductFilters) {
  const locale = useLocale();
  const isDemoAuthEnabled = useIsDemoAuthEnabled();
  const { activeTenantId, isReady } = useTenant();

  const query = useQuery<ProductListResponse, NormalizedApiError>({
    queryKey: productKeys.list(filters, locale, activeTenantId),
    enabled: isReady,
    queryFn: () => {
      if (shouldUseDemoData(isDemoAuthEnabled)) {
        return Promise.resolve(getDemoProducts(filters, locale, activeTenantId ?? undefined));
      }

      return productService.findAll(filters);
    },
    placeholderData: keepPreviousData,
  });

  return withTenantReadiness(query, isReady);
}
