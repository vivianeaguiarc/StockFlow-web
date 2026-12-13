"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { useLocale } from "next-intl";

import { getDemoCategories } from "@/demo";
import { shouldUseDemoData } from "@/demo/is-demo-enabled";
import { categoryKeys } from "@/features/categories/constants/query-keys";
import { categoryService } from "@/features/categories/services/category-service";
import type { CategoryListResponse } from "@/features/categories/types/category";
import type { CategoryFilters } from "@/features/categories/types/category-filters";
import { useTenant } from "@/features/tenant/hooks/use-tenant";
import { withTenantReadiness } from "@/features/tenant/utils/tenant-query";
import { useIsDemoAuthEnabled } from "@/providers/env-config-provider";
import type { NormalizedApiError } from "@/services/api";

export function useCategories(filters: CategoryFilters) {
  const locale = useLocale();
  const isDemoAuthEnabled = useIsDemoAuthEnabled();
  const { activeTenantId, isReady } = useTenant();

  const query = useQuery<CategoryListResponse, NormalizedApiError>({
    queryKey: categoryKeys.list(filters, locale, activeTenantId),
    enabled: isReady,
    queryFn: () => {
      if (shouldUseDemoData(isDemoAuthEnabled)) {
        return Promise.resolve(getDemoCategories(filters, locale, activeTenantId ?? undefined));
      }

      return categoryService.findAll(filters);
    },
    placeholderData: keepPreviousData,
  });

  return withTenantReadiness(query, isReady);
}
