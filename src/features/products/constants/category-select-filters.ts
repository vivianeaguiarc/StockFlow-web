import type { CategoryFilters } from "@/features/categories/types/category-filters";

/** Filtros para popular selects de categoria em formulários de produto. */
export const ACTIVE_CATEGORIES_SELECT_FILTERS: CategoryFilters = {
  page: 1,
  limit: 100,
  status: "active",
};

/**
 * Todas as categorias (ativas e inativas), para mostrar o nome da categoria
 * dos produtos: o contrato de produto só traz `categoryId`. 100 é o máximo
 * por página na API.
 */
export const CATEGORY_LOOKUP_FILTERS: CategoryFilters = {
  page: 1,
  limit: 100,
};
