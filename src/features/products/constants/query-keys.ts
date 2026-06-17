import type { ProductFilters } from "@/features/products/types/product-filters";
import { serializeProductFilters } from "@/features/products/types/product-filters";

export const productKeys = {
  all: ["products"] as const,
  list: (filters: ProductFilters, locale: string, tenantId?: string | null) =>
    [...productKeys.all, serializeProductFilters(filters), locale, tenantId ?? "default"] as const,
  details: () => [...productKeys.all, "detail"] as const,
  detail: (id: string) => [...productKeys.details(), id] as const,
};
