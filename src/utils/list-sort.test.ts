import { describe, expect, it } from "vitest";

import {
  fromSortingState,
  type ListSortConfig,
  parseListSort,
  sortByField,
  toSortingState,
  writeListSort,
} from "@/utils/list-sort";

type Field = "name" | "quantity";

const CONFIG: ListSortConfig<Field> = {
  fields: ["name", "quantity"],
  defaultSort: { sortBy: "name", sortOrder: "asc" },
};

describe("parseListSort", () => {
  it("lê a ordenação da URL", () => {
    expect(parseListSort(new URLSearchParams("sortBy=quantity&sortOrder=desc"), CONFIG)).toEqual({
      sortBy: "quantity",
      sortOrder: "desc",
    });
  });

  it("troca valores fora do contrato pelo padrão, em vez de a API responder 400", () => {
    expect(parseListSort(new URLSearchParams("sortBy=price&sortOrder=up"), CONFIG)).toEqual(
      CONFIG.defaultSort,
    );
  });
});

describe("writeListSort", () => {
  it("não suja a URL com a ordem padrão", () => {
    const params = new URLSearchParams();
    writeListSort(params, CONFIG.defaultSort, CONFIG);

    expect(params.toString()).toBe("");
  });

  it("escreve a ordem quando difere do padrão", () => {
    const params = new URLSearchParams();
    writeListSort(params, { sortBy: "name", sortOrder: "desc" }, CONFIG);

    expect(params.toString()).toBe("sortBy=name&sortOrder=desc");
  });
});

describe("conversão com o estado da tabela", () => {
  it("vai e volta sem perder informação", () => {
    const sort = { sortBy: "quantity", sortOrder: "desc" } as const;

    expect(toSortingState(sort)).toEqual([{ id: "quantity", desc: true }]);
    expect(fromSortingState(toSortingState(sort), CONFIG)).toEqual(sort);
  });

  it("coluna que a API não ordena volta ao padrão", () => {
    expect(fromSortingState([{ id: "category", desc: false }], CONFIG)).toEqual(CONFIG.defaultSort);
    expect(fromSortingState([], CONFIG)).toEqual(CONFIG.defaultSort);
  });
});

describe("sortByField", () => {
  const items = [
    { name: "banana", quantity: 3 },
    { name: "Abacaxi", quantity: 10 },
    { name: "cereja", quantity: 1 },
  ];

  it("ordena texto sem diferenciar maiúsculas", () => {
    const sorted = sortByField(items, { sortBy: "name", sortOrder: "asc" }, (i, f) => i[f]);
    expect(sorted.map((item) => item.name)).toEqual(["Abacaxi", "banana", "cereja"]);
  });

  it("ordena números numericamente e respeita a direção", () => {
    const sorted = sortByField(items, { sortBy: "quantity", sortOrder: "desc" }, (i, f) => i[f]);
    expect(sorted.map((item) => item.quantity)).toEqual([10, 3, 1]);
  });

  it("não altera a lista original", () => {
    sortByField(items, { sortBy: "quantity", sortOrder: "asc" }, (i, f) => i[f]);
    expect(items[0]?.name).toBe("banana");
  });
});
