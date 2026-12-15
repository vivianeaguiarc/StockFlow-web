import { z } from "zod";

import { API_PATHS } from "@/constants/api-paths";
import type {
  CreateStockMovementDTO,
  StockMovement,
  StockMovementListResponse,
  StockMovementResponse,
  StockMovementType,
} from "@/features/inventory/types/stock-movement";
import type { StockMovementFilters } from "@/features/inventory/types/stock-movement-filters";
import { apiClient, normalizePaginatedList, unwrapApiData } from "@/services/api";
import type { components, paths } from "@/types/api/stockflow-api";

type ApiStockMovementListItem = components["schemas"]["StockMovementListItem"];
type ApiStockMovement = components["schemas"]["StockMovement"];
type ApiCreateStockMovement = components["schemas"]["CreateStockMovementRequest"];
type ApiMovementType = ApiCreateStockMovement["type"];
type ApiListStockMovementsQuery = NonNullable<
  paths["/api/v1/stock-movements"]["get"]["parameters"]["query"]
>;

/**
 * Tradução entre o tipo da interface e o do contrato. Os `Record` exigem uma
 * entrada para cada valor: um tipo novo no backend deixa de compilar até a
 * interface decidir como tratá-lo.
 */
const TYPE_FROM_API: Record<ApiMovementType, StockMovementType> = {
  IN: "ENTRY",
  OUT: "EXIT",
  ADJUSTMENT: "ADJUSTMENT",
};

const TYPE_TO_API: Record<StockMovementType, ApiMovementType> = {
  ENTRY: "IN",
  EXIT: "OUT",
  ADJUSTMENT: "ADJUSTMENT",
};

const API_TYPES = Object.keys(TYPE_FROM_API) as [ApiMovementType, ...ApiMovementType[]];

/**
 * Campos comuns ao item do histórico (`StockMovementListItem`) e à resposta da
 * criação (`StockMovement`). Só o histórico traz `productName` e `userName`.
 */
const apiStockMovementSchema = z.object({
  id: z.string().min(1),
  companyId: z.string().optional(),
  productId: z.string().min(1),
  productName: z.string().optional(),
  userId: z.string().optional(),
  userName: z.string().optional(),
  userEmail: z.string().optional(),
  type: z.enum(API_TYPES),
  quantity: z.number().int(),
  previousQuantity: z.number().int().optional(),
  newQuantity: z.number().int().optional(),
  reason: z.string().nullish(),
  createdAt: z.string().optional(),
}) satisfies z.ZodType<ApiStockMovementListItem> & z.ZodType<ApiStockMovement>;

function normalizeStockMovement(data: unknown): StockMovement {
  const result = apiStockMovementSchema.safeParse(data);

  if (!result.success) {
    throw new Error(`Movimentação fora do contrato da API: ${z.prettifyError(result.error)}`);
  }

  const movement = result.data;

  return {
    id: movement.id,
    productId: movement.productId,
    productName: movement.productName?.trim() || undefined,
    movementType: TYPE_FROM_API[movement.type],
    quantity: movement.quantity,
    reason: movement.reason?.trim() || undefined,
    previousQuantity: movement.previousQuantity,
    newQuantity: movement.newQuantity,
    createdAt: movement.createdAt,
    createdBy: movement.userName?.trim() || undefined,
  };
}

function normalizeStockMovementList(
  data: unknown,
  filters?: StockMovementFilters,
): StockMovementListResponse {
  return normalizePaginatedList(data, normalizeStockMovement, {
    filters,
    listKeys: ["data"],
    errorLabel: "movimentações",
  });
}

function normalizeStockMovementResponse(data: unknown): StockMovementResponse {
  return normalizeStockMovement(unwrapApiData(data));
}

export function buildStockMovementQueryParams(
  filters?: StockMovementFilters,
): ApiListStockMovementsQuery {
  if (!filters) return {};

  const params: ApiListStockMovementsQuery = {
    page: filters.page,
    limit: filters.limit,
  };

  if (filters.movementType) params.type = TYPE_TO_API[filters.movementType];
  if (filters.productId?.trim()) params.productId = filters.productId.trim();

  return params;
}

/** O produto vai na URL; o corpo leva só tipo, quantidade e motivo. */
export function toCreateStockMovementRequest(
  payload: CreateStockMovementDTO,
): ApiCreateStockMovement {
  return {
    type: TYPE_TO_API[payload.movementType],
    quantity: payload.quantity,
    ...(payload.reason ? { reason: payload.reason } : {}),
  };
}

export function stockMovementCreatePath(productId: string): string {
  return `${API_PATHS.products}/${encodeURIComponent(productId)}/stock-movements`;
}

export const stockMovementService = {
  async findAll(filters?: StockMovementFilters): Promise<StockMovementListResponse> {
    const { data } = await apiClient.get(API_PATHS.stockMovements, {
      params: buildStockMovementQueryParams(filters),
    });
    return normalizeStockMovementList(data, filters);
  },

  async create(payload: CreateStockMovementDTO): Promise<StockMovementResponse> {
    const { data } = await apiClient.post(
      stockMovementCreatePath(payload.productId),
      toCreateStockMovementRequest(payload),
    );
    return normalizeStockMovementResponse(data);
  },
};
