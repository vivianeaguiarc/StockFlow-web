import type { ProductStatus } from "@/features/products/types/product";

/**
 * O backend persiste apenas `active`. "Sem estoque" e "estoque baixo" são
 * derivados com a mesma regra do filtro `lowStock` da API
 * (`quantity <= minimumStock`), para que tabela e filtro concordem.
 */
export function deriveProductStatus(product: {
  active: boolean;
  quantity: number;
  minimumStock: number;
}): ProductStatus {
  if (!product.active) return "inactive";
  if (product.quantity === 0) return "out_of_stock";
  if (product.quantity <= product.minimumStock) return "low_stock";
  return "active";
}
