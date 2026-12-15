import { beforeEach, describe, expect, it, vi } from "vitest";

import { API_PATHS } from "@/constants/api-paths";
import { formValuesToCreatePayload } from "@/features/inventory/schemas/stock-movement-schema";
import {
  buildStockMovementQueryParams,
  stockMovementService,
} from "@/features/inventory/services/stock-movement-service";
import { apiClient } from "@/services/api/api-client";
import type { components } from "@/types/api/stockflow-api";

vi.mock("@/services/api/api-client", () => ({
  apiClient: { get: vi.fn(), post: vi.fn(), patch: vi.fn(), delete: vi.fn() },
}));

type Schemas = components["schemas"];

const LIST_ITEM: Schemas["StockMovementListItem"] = {
  id: "mov-1",
  productId: "prod-1",
  productName: "Notebook Pro",
  userId: "user-1",
  userName: "Ana Souza",
  userEmail: "ana@example.com",
  type: "IN",
  quantity: 10,
  previousQuantity: 2,
  newQuantity: 12,
  reason: "Compra",
  createdAt: "2026-12-01T10:00:00.000Z",
};

const CREATED: Schemas["StockMovement"] = {
  id: "mov-2",
  companyId: "company-1",
  productId: "prod-1",
  userId: "user-1",
  type: "OUT",
  quantity: 3,
  previousQuantity: 12,
  newQuantity: 9,
  reason: null,
  createdAt: "2026-12-02T10:00:00.000Z",
};

describe("buildStockMovementQueryParams", () => {
  it("traduz o tipo e envia o produto e limit", () => {
    expect(
      buildStockMovementQueryParams({
        page: 2,
        limit: 20,
        movementType: "EXIT",
        productId: " prod-1 ",
      }),
    ).toEqual({ page: 2, limit: 20, type: "OUT", productId: "prod-1" });
  });
});

describe("stockMovementService (contrato)", () => {
  beforeEach(() => {
    vi.mocked(apiClient.get).mockReset();
    vi.mocked(apiClient.post).mockReset();
  });

  it("lê o histórico de /v1/stock-movements e traduz o tipo", async () => {
    const response: Schemas["PaginatedStockMovementsResponse"] = {
      data: [LIST_ITEM, { ...LIST_ITEM, id: "mov-3", type: "ADJUSTMENT" }],
      pagination: {
        page: 1,
        limit: 10,
        totalItems: 2,
        totalPages: 1,
        hasNextPage: false,
        hasPreviousPage: false,
      },
    };
    vi.mocked(apiClient.get).mockResolvedValue({ data: response });

    const result = await stockMovementService.findAll({ page: 1, limit: 10 });

    expect(apiClient.get).toHaveBeenCalledWith(API_PATHS.stockMovements, {
      params: { page: 1, limit: 10 },
    });
    expect(result.total).toBe(2);
    expect(result.data[0]).toMatchObject({
      movementType: "ENTRY",
      productName: "Notebook Pro",
      createdBy: "Ana Souza",
      previousQuantity: 2,
      newQuantity: 12,
    });
    expect(result.data[1]?.movementType).toBe("ADJUSTMENT");
  });

  it("falha de forma explícita com tipo fora do contrato", async () => {
    vi.mocked(apiClient.get).mockResolvedValue({
      data: { data: [{ ...LIST_ITEM, type: "ENTRY" }] },
    });

    await expect(stockMovementService.findAll({ page: 1, limit: 10 })).rejects.toThrow(
      /Movimentação fora do contrato da API/,
    );
  });

  it("cria pelo endpoint do produto com o tipo do contrato", async () => {
    vi.mocked(apiClient.post).mockResolvedValue({
      data: { success: true, message: "ok", data: CREATED },
    });

    const result = await stockMovementService.create(
      formValuesToCreatePayload({
        productId: "prod-1",
        movementType: "EXIT",
        quantity: 3,
        reason: " Venda ",
      }),
    );

    const expected: Schemas["CreateStockMovementRequest"] = {
      type: "OUT",
      quantity: 3,
      reason: "Venda",
    };
    expect(apiClient.post).toHaveBeenCalledWith("/v1/products/prod-1/stock-movements", expected);
    expect(result).toMatchObject({ id: "mov-2", movementType: "EXIT", reason: undefined });
  });
});
