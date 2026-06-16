import type { Product } from "@/features/products/types/product";

export type CategoryFilterOption = {
  id: string;
  label: string;
};

export function getCategoryFilterOptions(products: Product[]): CategoryFilterOption[] {
  const options = new Map<string, string>();

  for (const product of products) {
    if (!product.categoryId?.trim()) continue;

    options.set(product.categoryId, product.category?.trim() || product.categoryId);
  }

  return Array.from(options.entries())
    .map(([id, label]) => ({ id, label }))
    .sort((a, b) => a.label.localeCompare(b.label, "pt-BR"));
}

export function getProductPageRange(page: number, limit: number, total: number) {
  if (total <= 0) {
    return { from: 0, to: 0, total: 0 };
  }

  const from = (page - 1) * limit + 1;
  const to = Math.min(page * limit, total);

  return { from, to, total };
}

export function getTotalPages(total: number, limit: number, apiTotalPages?: number) {
  if (apiTotalPages && apiTotalPages > 0) return apiTotalPages;
  if (limit <= 0) return 1;

  return Math.max(1, Math.ceil(total / limit));
}
