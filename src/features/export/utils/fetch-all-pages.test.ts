import { describe, expect, it, vi } from "vitest";

import { fetchAllPages } from "@/features/export/utils/fetch-all-pages";

/** Simula uma listagem paginada da API com `total` itens numerados. */
function paginatedSource(total: number) {
  return vi.fn(async (page: number, limit: number) => ({
    data: Array.from({ length: total }, (_, index) => index + 1).slice(
      (page - 1) * limit,
      page * limit,
    ),
    total,
  }));
}

describe("fetchAllPages", () => {
  it("junta todas as páginas na ordem", async () => {
    const source = paginatedSource(250);

    const result = await fetchAllPages(source);

    expect(source.mock.calls.map(([page, limit]) => [page, limit])).toEqual([
      [1, 100],
      [2, 100],
      [3, 100],
    ]);
    expect(result.items).toHaveLength(250);
    expect(result.items.slice(0, 2)).toEqual([1, 2]);
    expect(result.items.at(-1)).toBe(250);
    expect(result.total).toBe(250);
  });

  it("faz uma só requisição quando tudo cabe na primeira página", async () => {
    const source = paginatedSource(30);

    const result = await fetchAllPages(source);

    expect(source).toHaveBeenCalledTimes(1);
    expect(result).toEqual({ items: expect.any(Array), total: 30 });
  });

  it("para no teto de páginas e informa o total real", async () => {
    const source = paginatedSource(1_500);

    const result = await fetchAllPages(source);

    expect(source).toHaveBeenCalledTimes(10);
    expect(result.items).toHaveLength(1_000);
    expect(result.total).toBe(1_500);
  });

  it("lida com listagem vazia", async () => {
    const result = await fetchAllPages(paginatedSource(0));

    expect(result).toEqual({ items: [], total: 0 });
  });
});
