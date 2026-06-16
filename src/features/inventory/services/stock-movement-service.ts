import type {
  CreateStockMovementDTO,
  StockMovement,
  StockMovementListResponse,
  StockMovementResponse,
  StockMovementType,
} from "@/features/inventory/types/stock-movement";
import type { StockMovementFilters } from "@/features/inventory/types/stock-movement-filters";
import { apiClient } from "@/services/api";

const STOCK_MOVEMENTS_BASE_PATH = "/stock-movements";

function normalizeMovementType(value: unknown): StockMovementType {
  if (typeof value !== "string") return "ENTRY";

  const normalized = value.toUpperCase().replace(/-/g, "_");

  switch (normalized) {
    case "EXIT":
    case "OUTBOUND":
    case "OUT":
    case "SAIDA":
    case "SAÍDA":
      return "EXIT";
    case "ADJUSTMENT":
    case "ADJUST":
    case "AJUSTE":
      return "ADJUSTMENT";
    case "ENTRY":
    case "INBOUND":
    case "IN":
    case "ENTRADA":
    default:
      return "ENTRY";
  }
}

function getNumericField(raw: Record<string, unknown>, keys: string[]): number {
  for (const key of keys) {
    const value = raw[key];

    if (typeof value === "number" && Number.isFinite(value)) return value;
    if (typeof value === "string" && value.trim() && !Number.isNaN(Number(value))) {
      return Number(value);
    }
  }

  return 0;
}

function getProductName(raw: Record<string, unknown>): string | undefined {
  if (typeof raw.productName === "string" && raw.productName.trim()) {
    return raw.productName.trim();
  }

  if (raw.product && typeof raw.product === "object") {
    const product = raw.product as { name?: unknown };
    if (typeof product.name === "string" && product.name.trim()) {
      return product.name.trim();
    }
  }

  return undefined;
}

function getProductSku(raw: Record<string, unknown>): string | undefined {
  if (typeof raw.productSku === "string" && raw.productSku.trim()) {
    return raw.productSku.trim();
  }

  if (typeof raw.sku === "string" && raw.sku.trim()) {
    return raw.sku.trim();
  }

  if (raw.product && typeof raw.product === "object") {
    const product = raw.product as { sku?: unknown };
    if (typeof product.sku === "string" && product.sku.trim()) {
      return product.sku.trim();
    }
  }

  return undefined;
}

function normalizeStockMovement(data: unknown): StockMovement {
  if (!data || typeof data !== "object") {
    throw new Error("Formato de movimentação inválido retornado pela API.");
  }

  const raw = data as Record<string, unknown>;

  const id = raw.id ?? raw.movementId;
  const productId = raw.productId ?? (raw.product as { id?: unknown } | undefined)?.id;

  if (typeof id !== "string" && typeof id !== "number") {
    throw new Error("Movimentação sem identificador válido.");
  }

  if (typeof productId !== "string" && typeof productId !== "number") {
    throw new Error("Movimentação sem produto associado.");
  }

  const quantity = getNumericField(raw, ["quantity", "amount", "qty"]);
  const previousQuantity = getNumericField(raw, [
    "previousQuantity",
    "previousStock",
    "stockBefore",
  ]);
  const newQuantity = getNumericField(raw, ["newQuantity", "newStock", "stockAfter"]);

  return {
    id: String(id),
    productId: String(productId),
    productName: getProductName(raw),
    productSku: getProductSku(raw),
    movementType: normalizeMovementType(raw.movementType ?? raw.type),
    quantity,
    reason: typeof raw.reason === "string" ? raw.reason.trim() : undefined,
    notes: typeof raw.notes === "string" ? raw.notes.trim() : undefined,
    previousQuantity:
      previousQuantity > 0 || raw.previousQuantity !== undefined ? previousQuantity : undefined,
    newQuantity: newQuantity > 0 || raw.newQuantity !== undefined ? newQuantity : undefined,
    createdAt: typeof raw.createdAt === "string" ? raw.createdAt : undefined,
    createdBy:
      typeof raw.createdBy === "string"
        ? raw.createdBy
        : typeof raw.userName === "string"
          ? raw.userName
          : undefined,
  };
}

function normalizeStockMovementList(
  data: unknown,
  filters?: StockMovementFilters,
): StockMovementListResponse {
  if (Array.isArray(data)) {
    return {
      data: data.map(normalizeStockMovement),
      total: data.length,
      page: filters?.page ?? 1,
      limit: filters?.limit,
    };
  }

  if (!data || typeof data !== "object") {
    throw new Error("Formato de listagem de movimentações inválido.");
  }

  const payload = data as {
    data?: unknown;
    items?: unknown;
    content?: unknown;
    movements?: unknown;
    stockMovements?: unknown;
    total?: unknown;
    totalElements?: unknown;
    page?: unknown;
    currentPage?: unknown;
    limit?: unknown;
    pageSize?: unknown;
    size?: unknown;
    totalPages?: unknown;
  };

  const list =
    payload.data ?? payload.items ?? payload.content ?? payload.movements ?? payload.stockMovements;

  if (!Array.isArray(list)) {
    throw new Error("Não foi possível obter a lista de movimentações da API.");
  }

  const total =
    typeof payload.total === "number"
      ? payload.total
      : typeof payload.totalElements === "number"
        ? payload.totalElements
        : list.length;

  const page =
    typeof payload.page === "number"
      ? payload.page
      : typeof payload.currentPage === "number"
        ? payload.currentPage
        : filters?.page;

  const limit =
    typeof payload.limit === "number"
      ? payload.limit
      : typeof payload.pageSize === "number"
        ? payload.pageSize
        : typeof payload.size === "number"
          ? payload.size
          : filters?.limit;

  const totalPages =
    typeof payload.totalPages === "number"
      ? payload.totalPages
      : limit && limit > 0
        ? Math.max(1, Math.ceil(total / limit))
        : undefined;

  return {
    data: list.map(normalizeStockMovement),
    total,
    page,
    limit,
    totalPages,
  };
}

function normalizeStockMovementResponse(data: unknown): StockMovementResponse {
  if (!data || typeof data !== "object") {
    throw new Error("Formato de movimentação inválido retornado pela API.");
  }

  const payload = data as { data?: unknown; movement?: unknown; stockMovement?: unknown };
  const movement = payload.data ?? payload.movement ?? payload.stockMovement ?? data;

  return normalizeStockMovement(movement);
}

function buildStockMovementQueryParams(
  filters?: StockMovementFilters,
): Record<string, string | number> {
  if (!filters) return {};

  const params: Record<string, string | number> = {
    page: filters.page,
    limit: filters.limit,
  };

  if (filters.search?.trim()) params.search = filters.search.trim();
  if (filters.movementType) params.movementType = filters.movementType;
  if (filters.productId?.trim()) params.productId = filters.productId.trim();

  return params;
}

export const stockMovementService = {
  async findAll(filters?: StockMovementFilters): Promise<StockMovementListResponse> {
    const { data } = await apiClient.get(STOCK_MOVEMENTS_BASE_PATH, {
      params: buildStockMovementQueryParams(filters),
    });
    return normalizeStockMovementList(data, filters);
  },

  async create(payload: CreateStockMovementDTO): Promise<StockMovementResponse> {
    const { data } = await apiClient.post(STOCK_MOVEMENTS_BASE_PATH, payload);
    return normalizeStockMovementResponse(data);
  },
};
