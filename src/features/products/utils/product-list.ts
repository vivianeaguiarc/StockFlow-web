import type { Product } from "@/features/products/types/product";

export type CategoryFilterOption = {
  id: string;
  label: string;
};

type CategoryReference = { id: string; name: string };

/**
 * Opções do filtro de categoria a partir da lista de categorias da empresa,
 * e não dos produtos da página atual (que só mostraria as categorias visíveis).
 */
export function getCategoryFilterOptions(categories: CategoryReference[]): CategoryFilterOption[] {
  return categories
    .map((category) => ({ id: category.id, label: category.name }))
    .sort((a, b) => a.label.localeCompare(b.label, "pt-BR"));
}

/**
 * O contrato de produto traz só `categoryId`. O nome vem da lista de
 * categorias; sem correspondência, o produto fica sem `category` e a tela
 * mostra "—".
 */
export function withCategoryNames(products: Product[], categories: CategoryReference[]): Product[] {
  if (categories.length === 0) return products;

  const nameById = new Map(categories.map((category) => [category.id, category.name]));

  return products.map((product) => {
    const name = product.categoryId ? nameById.get(product.categoryId) : undefined;
    return name ? { ...product, category: name } : product;
  });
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
