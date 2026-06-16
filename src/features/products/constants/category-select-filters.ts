import type { CategoryFilters } from "@/features/categories/types/category-filters";

/** Filtros para popular selects de categoria em formulários de produto. */
export const ACTIVE_CATEGORIES_SELECT_FILTERS: CategoryFilters = {
  page: 1,
  limit: 100,
  status: "active",
};
