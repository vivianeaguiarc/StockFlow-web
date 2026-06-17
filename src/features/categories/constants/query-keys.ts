import type { CategoryFilters } from "@/features/categories/types/category-filters";
import { serializeCategoryFilters } from "@/features/categories/types/category-filters";

export const categoryKeys = {
  all: ["categories"] as const,
  list: (filters: CategoryFilters, locale: string) =>
    [...categoryKeys.all, serializeCategoryFilters(filters), locale] as const,
  details: () => [...categoryKeys.all, "detail"] as const,
  detail: (id: string) => [...categoryKeys.details(), id] as const,
};
