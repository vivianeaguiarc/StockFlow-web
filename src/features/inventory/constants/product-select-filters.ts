import type { ProductFilters } from "@/features/products/types/product-filters";

/** Filtros para popular o select de produtos no formulário de movimentação. */
export const INVENTORY_PRODUCT_SELECT_FILTERS: ProductFilters = {
  page: 1,
  limit: 100,
  status: "active",
};
