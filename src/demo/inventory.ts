import type {
  StockMovement,
  StockMovementListResponse,
} from "@/features/inventory/types/stock-movement";
import type { StockMovementFilters } from "@/features/inventory/types/stock-movement-filters";

import { normalizeSearch, paginate } from "./paginate";
import { DEMO_PRODUCTS } from "./products";

type MovementSeed = {
  id: string;
  productId: string;
  movementType: StockMovement["movementType"];
  quantity: number;
  previousQuantity: number;
  reason: string;
  createdAt: string;
  createdBy: string;
};

const MOVEMENT_SEEDS: MovementSeed[] = [
  {
    id: "mov-001",
    productId: "prod-001",
    movementType: "ENTRY",
    quantity: 20,
    previousQuantity: 28,
    reason: "Reposição fornecedor",
    createdAt: "2026-06-15T14:20:00.000Z",
    createdBy: "Viviane Aguiar",
  },
  {
    id: "mov-002",
    productId: "prod-002",
    movementType: "EXIT",
    quantity: 5,
    previousQuantity: 37,
    reason: "Venda B2B",
    createdAt: "2026-06-15T11:05:00.000Z",
    createdBy: "Viviane Aguiar",
  },
  {
    id: "mov-003",
    productId: "prod-003",
    movementType: "ENTRY",
    quantity: 6,
    previousQuantity: 12,
    reason: "Entrada NF 4582",
    createdAt: "2026-06-14T16:40:00.000Z",
    createdBy: "Operador Estoque",
  },
  {
    id: "mov-004",
    productId: "prod-008",
    movementType: "ADJUSTMENT",
    quantity: 3,
    previousQuantity: 8,
    reason: "Inventário cíclico",
    createdAt: "2026-06-14T10:15:00.000Z",
    createdBy: "Viviane Aguiar",
  },
  {
    id: "mov-005",
    productId: "prod-004",
    movementType: "EXIT",
    quantity: 4,
    previousQuantity: 30,
    reason: "Saída e-commerce",
    createdAt: "2026-06-13T18:30:00.000Z",
    createdBy: "Operador Estoque",
  },
  {
    id: "mov-006",
    productId: "prod-012",
    movementType: "EXIT",
    quantity: 2,
    previousQuantity: 2,
    reason: "Últimas unidades vendidas",
    createdAt: "2026-06-13T09:00:00.000Z",
    createdBy: "Viviane Aguiar",
  },
  {
    id: "mov-007",
    productId: "prod-005",
    movementType: "ENTRY",
    quantity: 15,
    previousQuantity: 26,
    reason: "Compra emergencial",
    createdAt: "2026-06-12T15:45:00.000Z",
    createdBy: "Operador Estoque",
  },
  {
    id: "mov-008",
    productId: "prod-011",
    movementType: "ADJUSTMENT",
    quantity: 2,
    previousQuantity: 5,
    reason: "Correção pós-auditoria",
    createdAt: "2026-06-12T08:20:00.000Z",
    createdBy: "Viviane Aguiar",
  },
  {
    id: "mov-009",
    productId: "prod-006",
    movementType: "ENTRY",
    quantity: 4,
    previousQuantity: 8,
    reason: "Recebimento importação",
    createdAt: "2026-06-11T17:10:00.000Z",
    createdBy: "Operador Estoque",
  },
  {
    id: "mov-010",
    productId: "prod-014",
    movementType: "EXIT",
    quantity: 30,
    previousQuantity: 150,
    reason: "Consumo interno",
    createdAt: "2026-06-11T13:00:00.000Z",
    createdBy: "Viviane Aguiar",
  },
  {
    id: "mov-011",
    productId: "prod-007",
    movementType: "ENTRY",
    quantity: 25,
    previousQuantity: 30,
    reason: "NF 4570",
    createdAt: "2026-06-10T16:55:00.000Z",
    createdBy: "Operador Estoque",
  },
  {
    id: "mov-012",
    productId: "prod-013",
    movementType: "EXIT",
    quantity: 3,
    previousQuantity: 7,
    reason: "Pedido corporativo",
    createdAt: "2026-06-10T10:30:00.000Z",
    createdBy: "Viviane Aguiar",
  },
  {
    id: "mov-013",
    productId: "prod-015",
    movementType: "ADJUSTMENT",
    quantity: 1,
    previousQuantity: 3,
    reason: "Ajuste inventário",
    createdAt: "2026-06-09T14:00:00.000Z",
    createdBy: "Operador Estoque",
  },
  {
    id: "mov-014",
    productId: "prod-016",
    movementType: "ENTRY",
    quantity: 40,
    previousQuantity: 25,
    reason: "Reposição",
    createdAt: "2026-06-09T09:15:00.000Z",
    createdBy: "Viviane Aguiar",
  },
  {
    id: "mov-015",
    productId: "prod-017",
    movementType: "EXIT",
    quantity: 2,
    previousQuantity: 7,
    reason: "Projeto rede",
    createdAt: "2026-06-08T17:40:00.000Z",
    createdBy: "Operador Estoque",
  },
  {
    id: "mov-016",
    productId: "prod-018",
    movementType: "EXIT",
    quantity: 5,
    previousQuantity: 5,
    reason: "Esgotamento",
    createdAt: "2026-06-08T11:25:00.000Z",
    createdBy: "Viviane Aguiar",
  },
  {
    id: "mov-017",
    productId: "prod-019",
    movementType: "ENTRY",
    quantity: 10,
    previousQuantity: 4,
    reason: "NF 4555",
    createdAt: "2026-06-07T15:50:00.000Z",
    createdBy: "Operador Estoque",
  },
  {
    id: "mov-018",
    productId: "prod-020",
    movementType: "ADJUSTMENT",
    quantity: 3,
    previousQuantity: 6,
    reason: "Contagem física",
    createdAt: "2026-06-07T08:05:00.000Z",
    createdBy: "Viviane Aguiar",
  },
  {
    id: "mov-019",
    productId: "prod-009",
    movementType: "EXIT",
    quantity: 1,
    previousQuantity: 10,
    reason: "Showroom",
    createdAt: "2026-06-06T12:30:00.000Z",
    createdBy: "Operador Estoque",
  },
  {
    id: "mov-020",
    productId: "prod-010",
    movementType: "ENTRY",
    quantity: 3,
    previousQuantity: 4,
    reason: "NF 4540",
    createdAt: "2026-06-06T09:45:00.000Z",
    createdBy: "Viviane Aguiar",
  },
  {
    id: "mov-021",
    productId: "prod-001",
    movementType: "EXIT",
    quantity: 8,
    previousQuantity: 48,
    reason: "Campanha promocional",
    createdAt: "2026-06-05T18:00:00.000Z",
    createdBy: "Operador Estoque",
  },
  {
    id: "mov-022",
    productId: "prod-002",
    movementType: "ENTRY",
    quantity: 12,
    previousQuantity: 20,
    reason: "NF 4532",
    createdAt: "2026-06-05T14:10:00.000Z",
    createdBy: "Viviane Aguiar",
  },
  {
    id: "mov-023",
    productId: "prod-003",
    movementType: "EXIT",
    quantity: 2,
    previousQuantity: 18,
    reason: "Cliente premium",
    createdAt: "2026-06-04T16:25:00.000Z",
    createdBy: "Operador Estoque",
  },
  {
    id: "mov-024",
    productId: "prod-004",
    movementType: "ADJUSTMENT",
    quantity: 26,
    previousQuantity: 28,
    reason: "Reconciliação WMS",
    createdAt: "2026-06-04T10:00:00.000Z",
    createdBy: "Viviane Aguiar",
  },
  {
    id: "mov-025",
    productId: "prod-005",
    movementType: "EXIT",
    quantity: 6,
    previousQuantity: 41,
    reason: "Marketplace",
    createdAt: "2026-06-03T17:35:00.000Z",
    createdBy: "Operador Estoque",
  },
  {
    id: "mov-026",
    productId: "prod-006",
    movementType: "EXIT",
    quantity: 1,
    previousQuantity: 12,
    reason: "Venda direta",
    createdAt: "2026-06-03T11:50:00.000Z",
    createdBy: "Viviane Aguiar",
  },
  {
    id: "mov-027",
    productId: "prod-007",
    movementType: "EXIT",
    quantity: 10,
    previousQuantity: 55,
    reason: "Upgrade parque TI",
    createdAt: "2026-06-02T15:20:00.000Z",
    createdBy: "Operador Estoque",
  },
  {
    id: "mov-028",
    productId: "prod-008",
    movementType: "ENTRY",
    quantity: 5,
    previousQuantity: 3,
    reason: "NF 4510",
    createdAt: "2026-06-02T09:40:00.000Z",
    createdBy: "Viviane Aguiar",
  },
  {
    id: "mov-029",
    productId: "prod-014",
    movementType: "ENTRY",
    quantity: 50,
    previousQuantity: 70,
    reason: "Compra mensal",
    createdAt: "2026-06-01T13:15:00.000Z",
    createdBy: "Operador Estoque",
  },
  {
    id: "mov-030",
    productId: "prod-016",
    movementType: "EXIT",
    quantity: 15,
    previousQuantity: 65,
    reason: "Kit onboarding",
    createdAt: "2026-06-01T08:30:00.000Z",
    createdBy: "Viviane Aguiar",
  },
];

function toMovement(seed: MovementSeed): StockMovement {
  const product = DEMO_PRODUCTS.find((item) => item.id === seed.productId);

  return {
    id: seed.id,
    productId: seed.productId,
    productName: product?.name,
    productSku: product?.sku,
    movementType: seed.movementType,
    quantity: seed.quantity,
    reason: seed.reason,
    previousQuantity: seed.previousQuantity,
    newQuantity:
      seed.movementType === "ENTRY"
        ? seed.previousQuantity + seed.quantity
        : seed.movementType === "EXIT"
          ? seed.previousQuantity - seed.quantity
          : seed.quantity,
    createdAt: seed.createdAt,
    createdBy: seed.createdBy,
  };
}

export const DEMO_STOCK_MOVEMENTS: StockMovement[] = MOVEMENT_SEEDS.map(toMovement);

export function filterDemoStockMovements(filters?: StockMovementFilters): StockMovement[] {
  let items = [...DEMO_STOCK_MOVEMENTS];

  if (filters?.search) {
    const search = normalizeSearch(filters.search);
    items = items.filter(
      (movement) =>
        movement.productName?.toLowerCase().includes(search) ||
        movement.productSku?.toLowerCase().includes(search) ||
        movement.reason?.toLowerCase().includes(search),
    );
  }

  if (filters?.movementType) {
    items = items.filter((movement) => movement.movementType === filters.movementType);
  }

  if (filters?.productId?.trim()) {
    items = items.filter((movement) => movement.productId === filters.productId?.trim());
  }

  return items;
}

export function getDemoStockMovements(filters?: StockMovementFilters): StockMovementListResponse {
  const filtered = filterDemoStockMovements(filters);
  const page = filters?.page ?? 1;
  const limit = filters?.limit ?? 10;

  return paginate(filtered, page, limit);
}
