import { applyDemoCollection, type DemoStore } from "@/demo/demo-store";
import { resolveDemoLocale } from "@/demo/locale";
import {
  DEMO_MOVEMENT_CREATORS,
  getDemoMovementReason,
  getDemoOperatorName,
} from "@/demo/messages";
import { buildDemoProducts } from "@/demo/products";
import type {
  StockMovement,
  StockMovementListResponse,
} from "@/features/inventory/types/stock-movement";
import type { StockMovementFilters } from "@/features/inventory/types/stock-movement-filters";
import type { AppLocale } from "@/i18n/config";

import { paginate } from "./paginate";

type MovementSeed = {
  id: string;
  productId: string;
  movementType: StockMovement["movementType"];
  quantity: number;
  previousQuantity: number;
  createdAt: string;
};

const MOVEMENT_SEEDS: MovementSeed[] = [
  {
    id: "mov-001",
    productId: "prod-001",
    movementType: "ENTRY",
    quantity: 20,
    previousQuantity: 28,
    createdAt: "2026-06-15T14:20:00.000Z",
  },
  {
    id: "mov-002",
    productId: "prod-002",
    movementType: "EXIT",
    quantity: 5,
    previousQuantity: 37,
    createdAt: "2026-06-15T11:05:00.000Z",
  },
  {
    id: "mov-003",
    productId: "prod-003",
    movementType: "ENTRY",
    quantity: 6,
    previousQuantity: 12,
    createdAt: "2026-06-14T16:40:00.000Z",
  },
  {
    id: "mov-004",
    productId: "prod-008",
    movementType: "ADJUSTMENT",
    quantity: 3,
    previousQuantity: 8,
    createdAt: "2026-06-14T10:15:00.000Z",
  },
  {
    id: "mov-005",
    productId: "prod-004",
    movementType: "EXIT",
    quantity: 4,
    previousQuantity: 30,
    createdAt: "2026-06-13T18:30:00.000Z",
  },
  {
    id: "mov-006",
    productId: "prod-012",
    movementType: "EXIT",
    quantity: 2,
    previousQuantity: 2,
    createdAt: "2026-06-13T09:00:00.000Z",
  },
  {
    id: "mov-007",
    productId: "prod-005",
    movementType: "ENTRY",
    quantity: 15,
    previousQuantity: 26,
    createdAt: "2026-06-12T15:45:00.000Z",
  },
  {
    id: "mov-008",
    productId: "prod-011",
    movementType: "ADJUSTMENT",
    quantity: 2,
    previousQuantity: 5,
    createdAt: "2026-06-12T08:20:00.000Z",
  },
  {
    id: "mov-009",
    productId: "prod-006",
    movementType: "ENTRY",
    quantity: 4,
    previousQuantity: 8,
    createdAt: "2026-06-11T17:10:00.000Z",
  },
  {
    id: "mov-010",
    productId: "prod-014",
    movementType: "EXIT",
    quantity: 30,
    previousQuantity: 150,
    createdAt: "2026-06-11T13:00:00.000Z",
  },
  {
    id: "mov-011",
    productId: "prod-007",
    movementType: "ENTRY",
    quantity: 25,
    previousQuantity: 30,
    createdAt: "2026-06-10T16:55:00.000Z",
  },
  {
    id: "mov-012",
    productId: "prod-013",
    movementType: "EXIT",
    quantity: 3,
    previousQuantity: 7,
    createdAt: "2026-06-10T10:30:00.000Z",
  },
  {
    id: "mov-013",
    productId: "prod-015",
    movementType: "ADJUSTMENT",
    quantity: 1,
    previousQuantity: 3,
    createdAt: "2026-06-09T14:00:00.000Z",
  },
  {
    id: "mov-014",
    productId: "prod-016",
    movementType: "ENTRY",
    quantity: 40,
    previousQuantity: 25,
    createdAt: "2026-06-09T09:15:00.000Z",
  },
  {
    id: "mov-015",
    productId: "prod-017",
    movementType: "EXIT",
    quantity: 2,
    previousQuantity: 7,
    createdAt: "2026-06-08T17:40:00.000Z",
  },
  {
    id: "mov-016",
    productId: "prod-018",
    movementType: "EXIT",
    quantity: 5,
    previousQuantity: 5,
    createdAt: "2026-06-08T11:25:00.000Z",
  },
  {
    id: "mov-017",
    productId: "prod-019",
    movementType: "ENTRY",
    quantity: 10,
    previousQuantity: 4,
    createdAt: "2026-06-07T15:50:00.000Z",
  },
  {
    id: "mov-018",
    productId: "prod-020",
    movementType: "ADJUSTMENT",
    quantity: 3,
    previousQuantity: 6,
    createdAt: "2026-06-07T08:05:00.000Z",
  },
  {
    id: "mov-019",
    productId: "prod-009",
    movementType: "EXIT",
    quantity: 1,
    previousQuantity: 10,
    createdAt: "2026-06-06T12:30:00.000Z",
  },
  {
    id: "mov-020",
    productId: "prod-010",
    movementType: "ENTRY",
    quantity: 3,
    previousQuantity: 4,
    createdAt: "2026-06-06T09:45:00.000Z",
  },
  {
    id: "mov-021",
    productId: "prod-001",
    movementType: "EXIT",
    quantity: 8,
    previousQuantity: 48,
    createdAt: "2026-06-05T18:00:00.000Z",
  },
  {
    id: "mov-022",
    productId: "prod-002",
    movementType: "ENTRY",
    quantity: 12,
    previousQuantity: 20,
    createdAt: "2026-06-05T14:10:00.000Z",
  },
  {
    id: "mov-023",
    productId: "prod-003",
    movementType: "EXIT",
    quantity: 2,
    previousQuantity: 18,
    createdAt: "2026-06-04T16:25:00.000Z",
  },
  {
    id: "mov-024",
    productId: "prod-004",
    movementType: "ADJUSTMENT",
    quantity: 26,
    previousQuantity: 28,
    createdAt: "2026-06-04T10:00:00.000Z",
  },
  {
    id: "mov-025",
    productId: "prod-005",
    movementType: "EXIT",
    quantity: 6,
    previousQuantity: 41,
    createdAt: "2026-06-03T17:35:00.000Z",
  },
  {
    id: "mov-026",
    productId: "prod-006",
    movementType: "EXIT",
    quantity: 1,
    previousQuantity: 12,
    createdAt: "2026-06-03T11:50:00.000Z",
  },
  {
    id: "mov-027",
    productId: "prod-007",
    movementType: "EXIT",
    quantity: 10,
    previousQuantity: 55,
    createdAt: "2026-06-02T15:20:00.000Z",
  },
  {
    id: "mov-028",
    productId: "prod-008",
    movementType: "ENTRY",
    quantity: 5,
    previousQuantity: 3,
    createdAt: "2026-06-02T09:40:00.000Z",
  },
  {
    id: "mov-029",
    productId: "prod-014",
    movementType: "ENTRY",
    quantity: 50,
    previousQuantity: 70,
    createdAt: "2026-06-01T13:15:00.000Z",
  },
  {
    id: "mov-030",
    productId: "prod-016",
    movementType: "EXIT",
    quantity: 15,
    previousQuantity: 65,
    createdAt: "2026-06-01T08:30:00.000Z",
  },
  {
    id: "mov-ts-001",
    productId: "ts-prod-002",
    movementType: "ENTRY",
    quantity: 2,
    previousQuantity: 4,
    createdAt: "2026-06-15T10:00:00.000Z",
  },
  {
    id: "mov-ts-002",
    productId: "prod-006",
    movementType: "EXIT",
    quantity: 1,
    previousQuantity: 13,
    createdAt: "2026-06-14T09:30:00.000Z",
  },
  {
    id: "mov-ts-003",
    productId: "prod-017",
    movementType: "ENTRY",
    quantity: 3,
    previousQuantity: 2,
    createdAt: "2026-06-13T14:15:00.000Z",
  },
  {
    id: "mov-gw-001",
    productId: "gw-prod-001",
    movementType: "ENTRY",
    quantity: 200,
    previousQuantity: 280,
    createdAt: "2026-06-15T07:45:00.000Z",
  },
  {
    id: "mov-gw-002",
    productId: "gw-prod-003",
    movementType: "EXIT",
    quantity: 4,
    previousQuantity: 40,
    createdAt: "2026-06-14T11:20:00.000Z",
  },
  {
    id: "mov-gw-003",
    productId: "gw-prod-004",
    movementType: "ADJUSTMENT",
    quantity: 8,
    previousQuantity: 12,
    createdAt: "2026-06-12T16:00:00.000Z",
  },
];

function toMovement(
  seed: MovementSeed,
  locale: AppLocale,
  products: ReturnType<typeof buildDemoProducts>,
): StockMovement {
  const product = products.find((item) => item.id === seed.productId);
  const creatorKey = DEMO_MOVEMENT_CREATORS[seed.id] ?? "viviane";

  return {
    id: seed.id,
    productId: seed.productId,
    productName: product?.name,
    productSku: product?.sku,
    movementType: seed.movementType,
    quantity: seed.quantity,
    reason: getDemoMovementReason(seed.id, locale),
    previousQuantity: seed.previousQuantity,
    newQuantity:
      seed.movementType === "ENTRY"
        ? seed.previousQuantity + seed.quantity
        : seed.movementType === "EXIT"
          ? seed.previousQuantity - seed.quantity
          : seed.quantity,
    createdAt: seed.createdAt,
    createdBy: getDemoOperatorName(creatorKey, locale),
  };
}

export function buildDemoStockMovements(
  locale: AppLocale,
  tenantId?: string,
  store?: DemoStore,
): StockMovement[] {
  const products = buildDemoProducts(locale, tenantId, store);
  const productIds = new Set(products.map((item) => item.id));

  const seeded = MOVEMENT_SEEDS.filter((seed) => productIds.has(seed.productId)).map((seed) =>
    toMovement(seed, locale, products),
  );

  // Movimentações criadas na sessão mostram o nome atual do produto, como o histórico da API.
  return applyDemoCollection(seeded, store?.movements, tenantId, (movement) => {
    const product = products.find((item) => item.id === movement.productId);
    return { ...movement, productName: product?.name, productSku: product?.sku };
  });
}

/** @deprecated Use buildDemoStockMovements(locale) */
export const DEMO_STOCK_MOVEMENTS: StockMovement[] = buildDemoStockMovements("pt-BR");

export function filterDemoStockMovements(
  filters: StockMovementFilters | undefined,
  locale: AppLocale,
  tenantId?: string,
  store?: DemoStore,
): StockMovement[] {
  let items = buildDemoStockMovements(locale, tenantId, store);

  if (filters?.movementType) {
    items = items.filter((movement) => movement.movementType === filters.movementType);
  }

  if (filters?.productId?.trim()) {
    items = items.filter((movement) => movement.productId === filters.productId?.trim());
  }

  return items;
}

export function getDemoStockMovements(
  filters?: StockMovementFilters,
  locale?: string,
  tenantId?: string,
  store?: DemoStore,
): StockMovementListResponse {
  const resolvedLocale = resolveDemoLocale(locale);
  const filtered = filterDemoStockMovements(filters, resolvedLocale, tenantId, store);
  const page = filters?.page ?? 1;
  const limit = filters?.limit ?? 10;

  return paginate(filtered, page, limit);
}
