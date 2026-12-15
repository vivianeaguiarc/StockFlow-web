import { describe, expect, it } from "vitest";

import {
  hasActiveStockMovementFilters,
  parseStockMovementFiltersFromSearchParams,
  stockMovementFiltersToSearchParams,
} from "@/features/inventory/types/stock-movement-filters";

describe("filtros de movimentação na URL", () => {
  it("ignora a busca textual, que a API não suporta", () => {
    const filters = parseStockMovementFiltersFromSearchParams(new URLSearchParams("search=abc"));

    expect(filters).not.toHaveProperty("search");
    expect(hasActiveStockMovementFilters(filters)).toBe(false);
  });

  it("mantém produto e tipo", () => {
    const filters = parseStockMovementFiltersFromSearchParams(
      new URLSearchParams("productId=prod-1&movementType=exit"),
    );

    expect(filters).toMatchObject({ productId: "prod-1", movementType: "EXIT" });
    expect(stockMovementFiltersToSearchParams(filters).toString()).toBe(
      "movementType=EXIT&productId=prod-1",
    );
  });
});
