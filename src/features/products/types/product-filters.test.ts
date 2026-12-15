import { describe, expect, it } from "vitest";

import {
  hasActiveProductFilters,
  parseProductFiltersFromSearchParams,
} from "@/features/products/types/product-filters";

describe("parseProductFiltersFromSearchParams", () => {
  it("ignora filtros que a API não suporta", () => {
    const filters = parseProductFiltersFromSearchParams(
      new URLSearchParams("status=out_of_stock&minStock=1&maxStock=9"),
    );

    expect(filters.status).toBeUndefined();
    expect(filters).not.toHaveProperty("minStock");
    expect(filters).not.toHaveProperty("maxStock");
    expect(hasActiveProductFilters(filters)).toBe(false);
  });

  it("mantém estoque baixo", () => {
    const filters = parseProductFiltersFromSearchParams(new URLSearchParams("status=low_stock"));

    expect(filters.status).toBe("low_stock");
  });
});
