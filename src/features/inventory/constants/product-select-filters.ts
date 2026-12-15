import type { ProductFilters } from "@/features/products/types/product-filters";

/** Filtros para popular o select de produtos no formulário de movimentação. */
export const INVENTORY_PRODUCT_SELECT_FILTERS: ProductFilters = {
  page: 1,
  limit: 100,
  status: "active",
};

/**
 * Produtos para o filtro do histórico: inclui inativos, que também têm
 * movimentações. 100 é o máximo por página na API.
 */
export const INVENTORY_PRODUCT_FILTER_OPTIONS: ProductFilters = {
  page: 1,
  limit: 100,
};
