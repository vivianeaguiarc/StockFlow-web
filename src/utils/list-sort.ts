import type { SortingState } from "@tanstack/react-table";

export type SortOrder = "asc" | "desc";

/** Ordenação de uma listagem paginada no servidor (`sortBy` + `sortOrder` na API). */
export type ListSort<Field extends string> = {
  sortBy: Field;
  sortOrder: SortOrder;
};

/**
 * Configuração de ordenação de uma listagem: os campos que a API aceita em
 * `sortBy` (que são também os ids das colunas na tabela) e a ordem padrão.
 */
export type ListSortConfig<Field extends string> = {
  fields: readonly Field[];
  defaultSort: ListSort<Field>;
};

function isField<Field extends string>(
  value: string | null | undefined,
  fields: readonly Field[],
): value is Field {
  return value != null && (fields as readonly string[]).includes(value);
}

/** Lê `sortBy`/`sortOrder` da URL; valores fora do contrato caem no padrão. */
export function parseListSort<Field extends string>(
  searchParams: URLSearchParams,
  { fields, defaultSort }: ListSortConfig<Field>,
): ListSort<Field> {
  const sortBy = searchParams.get("sortBy");
  const sortOrder = searchParams.get("sortOrder");

  return {
    sortBy: isField(sortBy, fields) ? sortBy : defaultSort.sortBy,
    sortOrder: sortOrder === "asc" || sortOrder === "desc" ? sortOrder : defaultSort.sortOrder,
  };
}

/** Escreve a ordenação na URL só quando difere do padrão, para manter links curtos. */
export function writeListSort<Field extends string>(
  params: URLSearchParams,
  sort: Partial<ListSort<Field>>,
  { defaultSort }: ListSortConfig<Field>,
): void {
  const sortBy = sort.sortBy ?? defaultSort.sortBy;
  const sortOrder = sort.sortOrder ?? defaultSort.sortOrder;

  if (sortBy === defaultSort.sortBy && sortOrder === defaultSort.sortOrder) return;

  params.set("sortBy", sortBy);
  params.set("sortOrder", sortOrder);
}

export function toSortingState<Field extends string>(sort: ListSort<Field>): SortingState {
  return [{ id: sort.sortBy, desc: sort.sortOrder === "desc" }];
}

/** Converte o estado da tabela; coluna fora do contrato volta ao padrão. */
export function fromSortingState<Field extends string>(
  state: SortingState,
  { fields, defaultSort }: ListSortConfig<Field>,
): ListSort<Field> {
  const [first] = state;

  if (!first || !isField(first.id, fields)) return defaultSort;

  return { sortBy: first.id, sortOrder: first.desc ? "desc" : "asc" };
}

/**
 * Ordena uma lista em memória como a API ordenaria (usado pelo modo demo).
 * Textos comparam por `localeCompare`, sem diferenciar maiúsculas.
 */
export function sortByField<Item, Field extends string>(
  items: Item[],
  sort: ListSort<Field>,
  getValue: (item: Item, field: Field) => string | number | undefined,
): Item[] {
  const direction = sort.sortOrder === "desc" ? -1 : 1;

  return [...items].sort((a, b) => {
    const left = getValue(a, sort.sortBy);
    const right = getValue(b, sort.sortBy);

    if (left === right) return 0;
    if (left === undefined) return 1;
    if (right === undefined) return -1;

    const comparison =
      typeof left === "number" && typeof right === "number"
        ? left - right
        : String(left).localeCompare(String(right), "pt-BR", { sensitivity: "base" });

    return comparison * direction;
  });
}
