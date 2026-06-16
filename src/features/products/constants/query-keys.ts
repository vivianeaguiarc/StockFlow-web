import type { ProductFilters } from "@/features/products/types/product-filters";
import { serializeProductFilters } from "@/features/products/types/product-filters";

export const productKeys = {
  all: ["products"] as const,
  list: (filters: ProductFilters) =>
    [...productKeys.all, serializeProductFilters(filters)] as const,
  details: () => [...productKeys.all, "detail"] as const,
  detail: (id: string) => [...productKeys.details(), id] as const,
};
