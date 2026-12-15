import { buildDemoCategories } from "@/demo/categories";
import { applyDemoCollection, type DemoStore } from "@/demo/demo-store";
import { filterByTenant } from "@/demo/filter-by-tenant";
import { resolveDemoLocale } from "@/demo/locale";
import { getDemoProductName } from "@/demo/messages";
import { DEMO_TENANT_IDS } from "@/demo/tenants";
import type { Product, ProductListResponse } from "@/features/products/types/product";
import { PRODUCT_SORT, type ProductFilters } from "@/features/products/types/product-filters";
import { deriveProductStatus } from "@/features/products/utils/product-status";
import type { AppLocale } from "@/i18n/config";
import { sortByField } from "@/utils/list-sort";

import { normalizeSearch, paginate } from "./paginate";

type DemoProductSeed = {
  id: string;
  tenantId: string;
  sku: string;
  categoryId: string;
  quantity: number;
  minQuantity: number;
  price: number;
  status?: Product["status"];
  description?: string;
};

const PRODUCT_SEEDS: DemoProductSeed[] = [
  // StockFlow Demo — eletrônicos, periféricos, acessórios
  {
    id: "prod-001",
    tenantId: DEMO_TENANT_IDS.stockflow,
    sku: "MS-RGB-001",
    categoryId: "cat-perifericos",
    quantity: 48,
    minQuantity: 10,
    price: 189.9,
  },
  {
    id: "prod-002",
    tenantId: DEMO_TENANT_IDS.stockflow,
    sku: "TC-MEC-014",
    categoryId: "cat-perifericos",
    quantity: 32,
    minQuantity: 8,
    price: 449.0,
  },
  {
    id: "prod-003",
    tenantId: DEMO_TENANT_IDS.stockflow,
    sku: "MN-27-4K",
    categoryId: "cat-eletronicos",
    quantity: 18,
    minQuantity: 5,
    price: 1899.0,
  },
  {
    id: "prod-004",
    tenantId: DEMO_TENANT_IDS.stockflow,
    sku: "HS-WL-220",
    categoryId: "cat-perifericos",
    quantity: 26,
    minQuantity: 6,
    price: 329.5,
  },
  {
    id: "prod-005",
    tenantId: DEMO_TENANT_IDS.stockflow,
    sku: "WC-HD-108",
    categoryId: "cat-perifericos",
    quantity: 41,
    minQuantity: 12,
    price: 259.0,
  },
  {
    id: "prod-008",
    tenantId: DEMO_TENANT_IDS.stockflow,
    sku: "HB-USBC-07",
    categoryId: "cat-acessorios",
    quantity: 3,
    minQuantity: 10,
    price: 149.9,
    status: "low_stock",
  },
  {
    id: "prod-011",
    tenantId: DEMO_TENANT_IDS.stockflow,
    sku: "TB-10-WF",
    categoryId: "cat-eletronicos",
    quantity: 2,
    minQuantity: 8,
    price: 1599.0,
    status: "low_stock",
  },
  {
    id: "prod-013",
    tenantId: DEMO_TENANT_IDS.stockflow,
    sku: "SP-MN-ART",
    categoryId: "cat-acessorios",
    quantity: 4,
    minQuantity: 10,
    price: 279.0,
    status: "low_stock",
  },
  {
    id: "prod-015",
    tenantId: DEMO_TENANT_IDS.stockflow,
    sku: "CX-BT-360",
    categoryId: "cat-eletronicos",
    quantity: 1,
    minQuantity: 5,
    price: 399.0,
    status: "low_stock",
  },
  {
    id: "prod-016",
    tenantId: DEMO_TENANT_IDS.stockflow,
    sku: "MP-EXT-01",
    categoryId: "cat-acessorios",
    quantity: 65,
    minQuantity: 20,
    price: 89.9,
  },
  {
    id: "prod-018",
    tenantId: DEMO_TENANT_IDS.stockflow,
    sku: "ORG-CB-12",
    categoryId: "cat-acessorios",
    quantity: 0,
    minQuantity: 15,
    price: 45.0,
    status: "out_of_stock",
  },
  {
    id: "prod-020",
    tenantId: DEMO_TENANT_IDS.stockflow,
    sku: "SW-FT-100",
    categoryId: "cat-eletronicos",
    quantity: 3,
    minQuantity: 6,
    price: 799.0,
    status: "low_stock",
  },
  // Tech Solutions — notebooks, servidores, rede
  {
    id: "prod-006",
    tenantId: DEMO_TENANT_IDS.techSolutions,
    sku: "NB-PRO-15",
    categoryId: "cat-ts-notebooks",
    quantity: 12,
    minQuantity: 4,
    price: 5499.0,
  },
  {
    id: "ts-prod-001",
    tenantId: DEMO_TENANT_IDS.techSolutions,
    sku: "NB-UL-14",
    categoryId: "cat-ts-notebooks",
    quantity: 22,
    minQuantity: 6,
    price: 4299.0,
  },
  {
    id: "ts-prod-002",
    tenantId: DEMO_TENANT_IDS.techSolutions,
    sku: "SR-RK-2U",
    categoryId: "cat-ts-servidores",
    quantity: 6,
    minQuantity: 2,
    price: 18999.0,
  },
  {
    id: "prod-007",
    tenantId: DEMO_TENANT_IDS.techSolutions,
    sku: "SSD-1TB-NV",
    categoryId: "cat-ts-servidores",
    quantity: 55,
    minQuantity: 15,
    price: 499.9,
  },
  {
    id: "ts-prod-003",
    tenantId: DEMO_TENANT_IDS.techSolutions,
    sku: "FW-ENT-01",
    categoryId: "cat-ts-servidores",
    quantity: 4,
    minQuantity: 2,
    price: 7999.0,
    status: "low_stock",
  },
  {
    id: "prod-012",
    tenantId: DEMO_TENANT_IDS.techSolutions,
    sku: "RT-W6-500",
    categoryId: "cat-ts-rede",
    quantity: 0,
    minQuantity: 6,
    price: 699.0,
    status: "out_of_stock",
  },
  {
    id: "prod-017",
    tenantId: DEMO_TENANT_IDS.techSolutions,
    sku: "SW-24-GB",
    categoryId: "cat-ts-rede",
    quantity: 5,
    minQuantity: 4,
    price: 899.0,
    status: "low_stock",
  },
  {
    id: "ts-prod-004",
    tenantId: DEMO_TENANT_IDS.techSolutions,
    sku: "AP-W6E-01",
    categoryId: "cat-ts-rede",
    quantity: 14,
    minQuantity: 5,
    price: 1299.0,
  },
  // Global Warehouse — embalagens, logística, materiais
  {
    id: "gw-prod-001",
    tenantId: DEMO_TENANT_IDS.globalWarehouse,
    sku: "CX-PP-P",
    categoryId: "cat-gw-embalagens",
    quantity: 480,
    minQuantity: 100,
    price: 4.9,
  },
  {
    id: "gw-prod-002",
    tenantId: DEMO_TENANT_IDS.globalWarehouse,
    sku: "ENV-BOL-01",
    categoryId: "cat-gw-embalagens",
    quantity: 1200,
    minQuantity: 200,
    price: 1.2,
  },
  {
    id: "prod-014",
    tenantId: DEMO_TENANT_IDS.globalWarehouse,
    sku: "PP-A4-500",
    categoryId: "cat-gw-materiais",
    quantity: 120,
    minQuantity: 30,
    price: 32.9,
  },
  {
    id: "gw-prod-003",
    tenantId: DEMO_TENANT_IDS.globalWarehouse,
    sku: "PL-IND-01",
    categoryId: "cat-gw-logistica",
    quantity: 36,
    minQuantity: 10,
    price: 189.0,
  },
  {
    id: "prod-009",
    tenantId: DEMO_TENANT_IDS.globalWarehouse,
    sku: "CD-ERG-01",
    categoryId: "cat-gw-logistica",
    quantity: 9,
    minQuantity: 5,
    price: 1299.0,
  },
  {
    id: "gw-prod-004",
    tenantId: DEMO_TENANT_IDS.globalWarehouse,
    sku: "ST-50CM",
    categoryId: "cat-gw-logistica",
    quantity: 8,
    minQuantity: 12,
    price: 59.9,
    status: "low_stock",
  },
  {
    id: "prod-010",
    tenantId: DEMO_TENANT_IDS.globalWarehouse,
    sku: "IMP-LZ-200",
    categoryId: "cat-gw-materiais",
    quantity: 7,
    minQuantity: 3,
    price: 2199.0,
  },
  {
    id: "prod-019",
    tenantId: DEMO_TENANT_IDS.globalWarehouse,
    sku: "LM-LED-02",
    categoryId: "cat-gw-materiais",
    quantity: 6,
    minQuantity: 8,
    price: 179.0,
    status: "low_stock",
  },
  {
    id: "gw-prod-005",
    tenantId: DEMO_TENANT_IDS.globalWarehouse,
    sku: "LV-NIT-100",
    categoryId: "cat-gw-materiais",
    quantity: 0,
    minQuantity: 50,
    price: 24.5,
    status: "out_of_stock",
  },
];

function resolveProductStatus(seed: DemoProductSeed): Product["status"] {
  if (seed.status) return seed.status;
  if (seed.quantity === 0) return "out_of_stock";
  if (seed.quantity <= seed.minQuantity) return "low_stock";
  return "active";
}

export function buildDemoProducts(
  locale: AppLocale,
  tenantId?: string,
  store?: DemoStore,
): Product[] {
  const seeds = tenantId ? filterByTenant(PRODUCT_SEEDS, tenantId) : PRODUCT_SEEDS;
  const categoryNameById: Record<string, string> = Object.fromEntries(
    buildDemoCategories(locale, tenantId, store).map((category) => [category.id, category.name]),
  );

  const seeded = seeds.map(
    (seed): Product => ({
      id: seed.id,
      name: getDemoProductName(seed.id, locale),
      sku: seed.sku,
      description: seed.description,
      category: categoryNameById[seed.categoryId] ?? "—",
      categoryId: seed.categoryId,
      quantity: seed.quantity,
      minQuantity: seed.minQuantity,
      price: seed.price,
      status: resolveProductStatus(seed),
      createdAt: "2025-12-01T12:00:00.000Z",
      updatedAt: "2026-06-01T09:30:00.000Z",
    }),
  );

  // Itens alterados na sessão: status e nome da categoria são recalculados
  // como a API faria (o status deriva de active, quantity e minimumStock).
  return applyDemoCollection(seeded, store?.products, tenantId, (product) => ({
    ...product,
    category: product.categoryId ? categoryNameById[product.categoryId] : undefined,
    status: deriveProductStatus({
      active: product.status !== "inactive",
      quantity: product.quantity,
      minimumStock: product.minQuantity ?? 0,
    }),
  }));
}

/** @deprecated Use buildDemoProducts(locale) */
export const DEMO_PRODUCTS: Product[] = buildDemoProducts("pt-BR", DEMO_TENANT_IDS.stockflow);

/** Mesma semântica dos filtros `active` e `lowStock` da API (ver `buildProductQueryParams`). */
function matchesDemoStatusFilter(product: Product, status: Product["status"]): boolean {
  switch (status) {
    case "active":
      return product.status !== "inactive";
    case "inactive":
      return product.status === "inactive";
    case "low_stock":
      return product.status === "low_stock" || product.status === "out_of_stock";
    case "out_of_stock":
      return product.status === "out_of_stock";
  }
}

export function filterDemoProducts(
  filters: ProductFilters | undefined,
  locale: AppLocale,
  tenantId?: string,
  store?: DemoStore,
): Product[] {
  let items = buildDemoProducts(locale, tenantId, store);

  if (filters?.search) {
    const search = normalizeSearch(filters.search);
    // Como a API: busca só pelo nome.
    items = items.filter((product) => product.name.toLowerCase().includes(search));
  }

  if (filters?.status) {
    const { status } = filters;
    items = items.filter((product) => matchesDemoStatusFilter(product, status));
  }

  if (filters?.categoryId?.trim()) {
    items = items.filter((product) => product.categoryId === filters.categoryId?.trim());
  }

  // Ordena como a API, para o modo demo responder ao clique nos cabeçalhos.
  return sortByField(
    items,
    {
      sortBy: filters?.sortBy ?? PRODUCT_SORT.defaultSort.sortBy,
      sortOrder: filters?.sortOrder ?? PRODUCT_SORT.defaultSort.sortOrder,
    },
    (product, field) => product[field],
  );
}

export function getDemoProducts(
  filters?: ProductFilters,
  locale?: string,
  tenantId?: string,
  store?: DemoStore,
): ProductListResponse {
  const resolvedLocale = resolveDemoLocale(locale);
  const filtered = filterDemoProducts(filters, resolvedLocale, tenantId, store);
  const page = filters?.page ?? 1;
  const limit = filters?.limit ?? 10;

  return paginate(filtered, page, limit);
}

export function getDemoProductById(
  id: string,
  locale?: string,
  tenantId?: string,
  store?: DemoStore,
): Product | undefined {
  const resolvedLocale = resolveDemoLocale(locale);
  return buildDemoProducts(resolvedLocale, tenantId, store).find((product) => product.id === id);
}
