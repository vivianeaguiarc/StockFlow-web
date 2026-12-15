import { describe, expect, it } from "vitest";

import type { Product } from "@/features/products/types/product";
import {
  getCategoryFilterOptions,
  withCategoryNames,
} from "@/features/products/utils/product-list";

const product = (id: string, categoryId?: string): Product => ({
  id,
  name: id,
  sku: id,
  quantity: 1,
  status: "active",
  categoryId,
});

const categories = [
  { id: "cat-2", name: "Periféricos" },
  { id: "cat-1", name: "Eletrônicos" },
];

describe("withCategoryNames", () => {
  it("preenche o nome pela categoryId e deixa vazio quando não encontra", () => {
    const [withName, unknown, none] = withCategoryNames(
      [product("a", "cat-1"), product("b", "cat-x"), product("c")],
      categories,
    );

    expect(withName?.category).toBe("Eletrônicos");
    expect(unknown?.category).toBeUndefined();
    expect(none?.category).toBeUndefined();
  });
});

describe("getCategoryFilterOptions", () => {
  it("usa a lista de categorias, em ordem alfabética", () => {
    expect(getCategoryFilterOptions(categories)).toEqual([
      { id: "cat-1", label: "Eletrônicos" },
      { id: "cat-2", label: "Periféricos" },
    ]);
  });
});
