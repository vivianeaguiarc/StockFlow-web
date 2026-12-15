"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { useLocale } from "next-intl";

import { productKeys } from "@/features/products/constants/query-keys";
import type { ProductListResponse } from "@/features/products/types/product";
import type { ProductFilters } from "@/features/products/types/product-filters";
import { useTenant } from "@/features/tenant/hooks/use-tenant";
import { withTenantReadiness } from "@/features/tenant/utils/tenant-query";
import type { NormalizedApiError } from "@/services/api";
import { useRepositories } from "@/services/repositories";

export function useProducts(filters: ProductFilters) {
  const locale = useLocale();
  const { products } = useRepositories();
  const { activeTenantId, isReady } = useTenant();

  const query = useQuery<ProductListResponse, NormalizedApiError>({
    queryKey: productKeys.list(filters, locale, activeTenantId),
    enabled: isReady,
    queryFn: () => products.findAll(filters),
    placeholderData: keepPreviousData,
  });

  return withTenantReadiness(query, isReady);
}
