import { describe, expect, it } from "vitest";

import { extractApiErrorMessage, unwrapApiData } from "@/services/api/api-response";
import { normalizePaginatedList } from "@/services/api/pagination";
import type { components } from "@/types/api/stockflow-api";

type Item = { id: string };

function normalizeItem(value: unknown): Item {
  return { id: String((value as { id: unknown }).id) };
}

describe("normalizePaginatedList", () => {
  it("lê o envelope paginado do contrato do StockFlow-api (totalItems)", () => {
    const pagination: components["schemas"]["PaginationMeta"] = {
      page: 2,
      limit: 10,
      totalItems: 95,
      totalPages: 10,
      hasNextPage: true,
      hasPreviousPage: true,
    };

    const result = normalizePaginatedList(
      { success: true, message: "ok", data: [{ id: "a" }], pagination },
      normalizeItem,
      {},
    );

    expect(result).toEqual({ data: [{ id: "a" }], total: 95, page: 2, limit: 10, totalPages: 10 });
  });

  it("aceita array direto e usa o tamanho como total", () => {
    const result = normalizePaginatedList([{ id: 1 }, { id: 2 }], normalizeItem, {
      filters: { page: 3, limit: 10 },
    });

    expect(result).toEqual({
      data: [{ id: "1" }, { id: "2" }],
      total: 2,
      page: 3,
      limit: 10,
    });
  });

  it("aceita envelope { data, meta }", () => {
    const result = normalizePaginatedList(
      { data: [{ id: "a" }], meta: { total: 25, page: 2, limit: 10, totalPages: 3 } },
      normalizeItem,
      {},
    );

    expect(result).toEqual({ data: [{ id: "a" }], total: 25, page: 2, limit: 10, totalPages: 3 });
  });

  it("aceita envelope { items, pagination } com números em string", () => {
    const result = normalizePaginatedList(
      { items: [{ id: "a" }], pagination: { count: "40", currentPage: "1", pageSize: "20" } },
      normalizeItem,
      {},
    );

    expect(result).toMatchObject({ total: 40, page: 1, limit: 20, totalPages: 2 });
  });

  it("aceita formato Spring ({ content, totalElements, size })", () => {
    const result = normalizePaginatedList(
      { content: [{ id: "a" }], totalElements: 11, size: 5 },
      normalizeItem,
      {},
    );

    expect(result).toMatchObject({ total: 11, limit: 5, totalPages: 3 });
  });

  it("usa filtros como fallback de page/limit e calcula totalPages", () => {
    const result = normalizePaginatedList({ data: [], total: 0 }, normalizeItem, {
      filters: { page: 1, limit: 10 },
    });

    expect(result).toMatchObject({ total: 0, page: 1, limit: 10, totalPages: 1 });
  });

  it("respeita listKeys customizadas", () => {
    const result = normalizePaginatedList({ products: [{ id: "p" }] }, normalizeItem, {
      listKeys: ["products"],
    });

    expect(result.data).toEqual([{ id: "p" }]);
  });

  it("lança erro quando não encontra a lista", () => {
    expect(() =>
      normalizePaginatedList({ results: [] }, normalizeItem, { errorLabel: "produtos" }),
    ).toThrow("Não foi possível obter a lista de produtos da API.");
  });

  it.each([null, "texto", 42])("lança erro para payload inválido (%s)", (payload) => {
    expect(() => normalizePaginatedList(payload, normalizeItem, { errorLabel: "x" })).toThrow(
      "Formato de listagem de x inválido.",
    );
  });

  it("propaga erro do normalizador de item", () => {
    const failing = () => {
      throw new Error("Produto sem identificador válido.");
    };

    expect(() => normalizePaginatedList([{}], failing, {})).toThrow(
      "Produto sem identificador válido.",
    );
  });
});

describe("unwrapApiData", () => {
  it("desembrulha envelope { data: {...} }", () => {
    expect(unwrapApiData({ data: { id: 1 }, status: "ok" })).toEqual({ id: 1 });
  });

  it("retorna o próprio objeto quando não há envelope", () => {
    expect(unwrapApiData({ id: 1 })).toEqual({ id: 1 });
  });

  it("não desembrulha data quando é array", () => {
    const payload = { data: [1, 2] };
    expect(unwrapApiData(payload)).toBe(payload);
  });

  it.each([null, [], "x"])("retorna null para não-objeto (%s)", (value) => {
    expect(unwrapApiData(value)).toBeNull();
  });
});

describe("extractApiErrorMessage", () => {
  it("prioriza message > error > detail > title", () => {
    expect(extractApiErrorMessage({ error: "e", message: "m" })).toBe("m");
    expect(extractApiErrorMessage({ title: "t", detail: "d" })).toBe("d");
  });

  it("aceita string direta e ignora vazias", () => {
    expect(extractApiErrorMessage("  falhou  ")).toBe("falhou");
    expect(extractApiErrorMessage({ message: "   " })).toBeUndefined();
  });

  it("ignora message não-string (ex.: array de validação)", () => {
    expect(extractApiErrorMessage({ message: ["campo inválido"] })).toBeUndefined();
  });
});
