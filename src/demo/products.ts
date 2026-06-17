import { buildDemoCategories } from "@/demo/categories";
import { resolveDemoLocale } from "@/demo/locale";
import { getDemoProductName } from "@/demo/messages";
import type { Product, ProductListResponse } from "@/features/products/types/product";
import type { ProductFilters } from "@/features/products/types/product-filters";
import type { AppLocale } from "@/i18n/config";

import { normalizeSearch, paginate } from "./paginate";

type DemoProductSeed = {
  id: string;
  sku: string;
  categoryId: string;
  quantity: number;
  minQuantity: number;
  price: number;
  status?: Product["status"];
  description?: string;
};

const PRODUCT_SEEDS: DemoProductSeed[] = [
  {
    id: "prod-001",
    sku: "MS-RGB-001",
    categoryId: "cat-perifericos",
    quantity: 48,
    minQuantity: 10,
    price: 189.9,
  },
  {
    id: "prod-002",
    sku: "TC-MEC-014",
    categoryId: "cat-perifericos",
    quantity: 32,
    minQuantity: 8,
    price: 449.0,
  },
  {
    id: "prod-003",
    sku: "MN-27-4K",
    categoryId: "cat-eletronicos",
    quantity: 18,
    minQuantity: 5,
    price: 1899.0,
  },
  {
    id: "prod-004",
    sku: "HS-WL-220",
    categoryId: "cat-perifericos",
    quantity: 26,
    minQuantity: 6,
    price: 329.5,
  },
  {
    id: "prod-005",
    sku: "WC-HD-108",
    categoryId: "cat-perifericos",
    quantity: 41,
    minQuantity: 12,
    price: 259.0,
  },
  {
    id: "prod-006",
    sku: "NB-PRO-15",
    categoryId: "cat-informatica",
    quantity: 12,
    minQuantity: 4,
    price: 5499.0,
  },
  {
    id: "prod-007",
    sku: "SSD-1TB-NV",
    categoryId: "cat-informatica",
    quantity: 55,
    minQuantity: 15,
    price: 499.9,
  },
  {
    id: "prod-008",
    sku: "HB-USBC-07",
    categoryId: "cat-acessorios",
    quantity: 3,
    minQuantity: 10,
    price: 149.9,
    status: "low_stock",
  },
  {
    id: "prod-009",
    sku: "CD-ERG-01",
    categoryId: "cat-escritorio",
    quantity: 9,
    minQuantity: 5,
    price: 1299.0,
  },
  {
    id: "prod-010",
    sku: "IMP-LZ-200",
    categoryId: "cat-escritorio",
    quantity: 7,
    minQuantity: 3,
    price: 2199.0,
  },
  {
    id: "prod-011",
    sku: "TB-10-WF",
    categoryId: "cat-eletronicos",
    quantity: 2,
    minQuantity: 8,
    price: 1599.0,
    status: "low_stock",
  },
  {
    id: "prod-012",
    sku: "RT-W6-500",
    categoryId: "cat-informatica",
    quantity: 0,
    minQuantity: 6,
    price: 699.0,
    status: "out_of_stock",
  },
  {
    id: "prod-013",
    sku: "SP-MN-ART",
    categoryId: "cat-acessorios",
    quantity: 4,
    minQuantity: 10,
    price: 279.0,
    status: "low_stock",
  },
  {
    id: "prod-014",
    sku: "PP-A4-500",
    categoryId: "cat-escritorio",
    quantity: 120,
    minQuantity: 30,
    price: 32.9,
  },
  {
    id: "prod-015",
    sku: "CX-BT-360",
    categoryId: "cat-eletronicos",
    quantity: 1,
    minQuantity: 5,
    price: 399.0,
    status: "low_stock",
  },
  {
    id: "prod-016",
    sku: "MP-EXT-01",
    categoryId: "cat-acessorios",
    quantity: 65,
    minQuantity: 20,
    price: 89.9,
  },
  {
    id: "prod-017",
    sku: "SW-24-GB",
    categoryId: "cat-informatica",
    quantity: 5,
    minQuantity: 4,
    price: 899.0,
    status: "low_stock",
  },
  {
    id: "prod-018",
    sku: "ORG-CB-12",
    categoryId: "cat-acessorios",
    quantity: 0,
    minQuantity: 15,
    price: 45.0,
    status: "out_of_stock",
  },
  {
    id: "prod-019",
    sku: "LM-LED-02",
    categoryId: "cat-escritorio",
    quantity: 6,
    minQuantity: 8,
    price: 179.0,
    status: "low_stock",
  },
  {
    id: "prod-020",
    sku: "SW-FT-100",
    categoryId: "cat-eletronicos",
    quantity: 3,
    minQuantity: 6,
    price: 799.0,
    status: "low_stock",
  },
];

function resolveProductStatus(seed: DemoProductSeed): Product["status"] {
  if (seed.status) return seed.status;
  if (seed.quantity === 0) return "out_of_stock";
  if (seed.quantity <= seed.minQuantity) return "low_stock";
  return "active";
}

export function buildDemoProducts(locale: AppLocale): Product[] {
  const categoryNameById = Object.fromEntries(
    buildDemoCategories(locale).map((category) => [category.id, category.name]),
  );

  return PRODUCT_SEEDS.map((seed) => ({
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
  }));
}

/** @deprecated Use buildDemoProducts(locale) */
export const DEMO_PRODUCTS: Product[] = buildDemoProducts("pt-BR");

export function filterDemoProducts(
  filters: ProductFilters | undefined,
  locale: AppLocale,
): Product[] {
  let items = buildDemoProducts(locale);

  if (filters?.search) {
    const search = normalizeSearch(filters.search);
    items = items.filter(
      (product) =>
        product.name.toLowerCase().includes(search) ||
        product.sku.toLowerCase().includes(search) ||
        product.category.toLowerCase().includes(search),
    );
  }

  if (filters?.status) {
    items = items.filter((product) => product.status === filters.status);
  }

  if (filters?.categoryId?.trim()) {
    items = items.filter((product) => product.categoryId === filters.categoryId?.trim());
  }

  if (filters?.minStock !== undefined) {
    items = items.filter((product) => product.quantity >= filters.minStock!);
  }

  if (filters?.maxStock !== undefined) {
    items = items.filter((product) => product.quantity <= filters.maxStock!);
  }

  return items;
}

export function getDemoProducts(filters?: ProductFilters, locale?: string): ProductListResponse {
  const resolvedLocale = resolveDemoLocale(locale);
  const filtered = filterDemoProducts(filters, resolvedLocale);
  const page = filters?.page ?? 1;
  const limit = filters?.limit ?? 10;

  return paginate(filtered, page, limit);
}

export function getDemoProductById(id: string, locale?: string): Product | undefined {
  const resolvedLocale = resolveDemoLocale(locale);
  return buildDemoProducts(resolvedLocale).find((product) => product.id === id);
}
