import { resolveDemoLocale } from "@/demo/locale";
import { getDemoCategoryCopy } from "@/demo/messages";
import type { Category } from "@/features/categories/types/category";
import type { CategoryFilters } from "@/features/categories/types/category-filters";
import type { AppLocale } from "@/i18n/config";

import { normalizeSearch, paginate } from "./paginate";

const CATEGORY_SEEDS = [
  { id: "cat-eletronicos", status: "active" as const, createdAt: "2025-11-01T10:00:00.000Z" },
  { id: "cat-perifericos", status: "active" as const, createdAt: "2025-11-02T10:00:00.000Z" },
  { id: "cat-escritorio", status: "active" as const, createdAt: "2025-11-03T10:00:00.000Z" },
  { id: "cat-informatica", status: "active" as const, createdAt: "2025-11-04T10:00:00.000Z" },
  { id: "cat-acessorios", status: "active" as const, createdAt: "2025-11-05T10:00:00.000Z" },
];

export function buildDemoCategories(locale: AppLocale): Category[] {
  return CATEGORY_SEEDS.map((seed) => {
    const copy = getDemoCategoryCopy(seed.id, locale);

    return {
      id: seed.id,
      name: copy.name,
      description: copy.description,
      status: seed.status,
      createdAt: seed.createdAt,
    };
  });
}

/** @deprecated Use buildDemoCategories(locale) */
export const DEMO_CATEGORIES: Category[] = buildDemoCategories("pt-BR");

export function filterDemoCategories(
  filters: CategoryFilters | undefined,
  locale: AppLocale,
): Category[] {
  let items = buildDemoCategories(locale);

  if (filters?.search) {
    const search = normalizeSearch(filters.search);
    items = items.filter(
      (category) =>
        category.name.toLowerCase().includes(search) ||
        category.description?.toLowerCase().includes(search),
    );
  }

  if (filters?.status) {
    items = items.filter((category) => category.status === filters.status);
  }

  return items;
}

export function getDemoCategories(filters?: CategoryFilters, locale?: string) {
  const resolvedLocale = resolveDemoLocale(locale);
  const filtered = filterDemoCategories(filters, resolvedLocale);
  const page = filters?.page ?? 1;
  const limit = filters?.limit ?? 10;

  return paginate(filtered, page, limit);
}
