import { applyDemoCollection, type DemoStore } from "@/demo/demo-store";
import { filterByTenant } from "@/demo/filter-by-tenant";
import { resolveDemoLocale } from "@/demo/locale";
import { getDemoCategoryCopy } from "@/demo/messages";
import { DEMO_TENANT_IDS } from "@/demo/tenants";
import type { Category } from "@/features/categories/types/category";
import { CATEGORY_SORT, type CategoryFilters } from "@/features/categories/types/category-filters";
import type { AppLocale } from "@/i18n/config";
import { sortByField } from "@/utils/list-sort";

import { normalizeSearch, paginate } from "./paginate";

const CATEGORY_SEEDS = [
  {
    id: "cat-eletronicos",
    tenantId: DEMO_TENANT_IDS.stockflow,
    status: "active" as const,
    createdAt: "2025-11-01T10:00:00.000Z",
  },
  {
    id: "cat-perifericos",
    tenantId: DEMO_TENANT_IDS.stockflow,
    status: "active" as const,
    createdAt: "2025-11-02T10:00:00.000Z",
  },
  {
    id: "cat-acessorios",
    tenantId: DEMO_TENANT_IDS.stockflow,
    status: "active" as const,
    createdAt: "2025-11-05T10:00:00.000Z",
  },
  {
    id: "cat-ts-notebooks",
    tenantId: DEMO_TENANT_IDS.techSolutions,
    status: "active" as const,
    createdAt: "2025-10-10T10:00:00.000Z",
  },
  {
    id: "cat-ts-servidores",
    tenantId: DEMO_TENANT_IDS.techSolutions,
    status: "active" as const,
    createdAt: "2025-10-11T10:00:00.000Z",
  },
  {
    id: "cat-ts-rede",
    tenantId: DEMO_TENANT_IDS.techSolutions,
    status: "active" as const,
    createdAt: "2025-10-12T10:00:00.000Z",
  },
  {
    id: "cat-gw-embalagens",
    tenantId: DEMO_TENANT_IDS.globalWarehouse,
    status: "active" as const,
    createdAt: "2025-09-01T10:00:00.000Z",
  },
  {
    id: "cat-gw-logistica",
    tenantId: DEMO_TENANT_IDS.globalWarehouse,
    status: "active" as const,
    createdAt: "2025-09-02T10:00:00.000Z",
  },
  {
    id: "cat-gw-materiais",
    tenantId: DEMO_TENANT_IDS.globalWarehouse,
    status: "active" as const,
    createdAt: "2025-09-03T10:00:00.000Z",
  },
] as const;

export function buildDemoCategories(
  locale: AppLocale,
  tenantId?: string,
  store?: DemoStore,
): Category[] {
  const seeds = tenantId ? filterByTenant(CATEGORY_SEEDS, tenantId) : [...CATEGORY_SEEDS];

  const seeded = seeds.map((seed): Category => {
    const copy = getDemoCategoryCopy(seed.id, locale);

    return {
      id: seed.id,
      name: copy.name,
      description: copy.description,
      status: seed.status,
      createdAt: seed.createdAt,
    };
  });

  return applyDemoCollection(seeded, store?.categories, tenantId);
}

/** @deprecated Use buildDemoCategories(locale) */
export const DEMO_CATEGORIES: Category[] = buildDemoCategories("pt-BR", DEMO_TENANT_IDS.stockflow);

export function filterDemoCategories(
  filters: CategoryFilters | undefined,
  locale: AppLocale,
  tenantId?: string,
  store?: DemoStore,
): Category[] {
  let items = buildDemoCategories(locale, tenantId, store);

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

  return sortByField(
    items,
    {
      sortBy: filters?.sortBy ?? CATEGORY_SORT.defaultSort.sortBy,
      sortOrder: filters?.sortOrder ?? CATEGORY_SORT.defaultSort.sortOrder,
    },
    (category, field) => category[field],
  );
}

export function getDemoCategories(
  filters?: CategoryFilters,
  locale?: string,
  tenantId?: string,
  store?: DemoStore,
) {
  const resolvedLocale = resolveDemoLocale(locale);
  const filtered = filterDemoCategories(filters, resolvedLocale, tenantId, store);
  const page = filters?.page ?? 1;
  const limit = filters?.limit ?? 10;

  return paginate(filtered, page, limit);
}
