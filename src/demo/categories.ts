import type { Category } from "@/features/categories/types/category";
import type { CategoryFilters } from "@/features/categories/types/category-filters";

import { normalizeSearch, paginate } from "./paginate";

export const DEMO_CATEGORIES: Category[] = [
  {
    id: "cat-eletronicos",
    name: "Eletrônicos",
    description: "Dispositivos eletrônicos e componentes",
    status: "active",
    createdAt: "2025-11-01T10:00:00.000Z",
  },
  {
    id: "cat-perifericos",
    name: "Periféricos",
    description: "Mouses, teclados, headsets e acessórios de entrada",
    status: "active",
    createdAt: "2025-11-02T10:00:00.000Z",
  },
  {
    id: "cat-escritorio",
    name: "Escritório",
    description: "Material de escritório e organização",
    status: "active",
    createdAt: "2025-11-03T10:00:00.000Z",
  },
  {
    id: "cat-informatica",
    name: "Informática",
    description: "Hardware, notebooks e componentes de TI",
    status: "active",
    createdAt: "2025-11-04T10:00:00.000Z",
  },
  {
    id: "cat-acessorios",
    name: "Acessórios",
    description: "Cabos, adaptadores e acessórios diversos",
    status: "active",
    createdAt: "2025-11-05T10:00:00.000Z",
  },
];

export function filterDemoCategories(filters?: CategoryFilters): Category[] {
  let items = [...DEMO_CATEGORIES];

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

export function getDemoCategories(filters?: CategoryFilters) {
  const filtered = filterDemoCategories(filters);
  const page = filters?.page ?? 1;
  const limit = filters?.limit ?? 10;

  return paginate(filtered, page, limit);
}
