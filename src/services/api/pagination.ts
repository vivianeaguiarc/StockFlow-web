export type PaginatedListResult<T> = {
  data: T[];
  total?: number;
  page?: number;
  limit?: number;
  totalPages?: number;
};

type PaginationFilters = {
  page?: number;
  limit?: number;
};

function getNumberField(source: Record<string, unknown>, keys: string[]): number | undefined {
  for (const key of keys) {
    const value = source[key];

    if (typeof value === "number" && Number.isFinite(value)) return value;
    if (typeof value === "string" && value.trim() && !Number.isNaN(Number(value))) {
      return Number(value);
    }
  }

  return undefined;
}

function extractMeta(payload: Record<string, unknown>): Record<string, unknown> {
  if (payload.meta && typeof payload.meta === "object" && !Array.isArray(payload.meta)) {
    return payload.meta as Record<string, unknown>;
  }

  if (
    payload.pagination &&
    typeof payload.pagination === "object" &&
    !Array.isArray(payload.pagination)
  ) {
    return payload.pagination as Record<string, unknown>;
  }

  return payload;
}

function extractList(payload: Record<string, unknown>, listKeys: string[]): unknown[] | null {
  for (const key of listKeys) {
    const value = payload[key];

    if (Array.isArray(value)) {
      return value;
    }
  }

  return null;
}

/**
 * Normaliza respostas paginadas da API (array direto, `{ data, meta }`, Spring-style, etc.).
 */
export function normalizePaginatedList<T>(
  data: unknown,
  normalizeItem: (item: unknown) => T,
  options: {
    filters?: PaginationFilters;
    listKeys?: string[];
    errorLabel?: string;
  },
): PaginatedListResult<T> {
  const listKeys = options.listKeys ?? ["data", "items", "content"];
  const errorLabel = options.errorLabel ?? "lista";

  if (Array.isArray(data)) {
    return {
      data: data.map(normalizeItem),
      total: data.length,
      page: options.filters?.page ?? 1,
      limit: options.filters?.limit,
    };
  }

  if (!data || typeof data !== "object") {
    throw new Error(`Formato de listagem de ${errorLabel} inválido.`);
  }

  const payload = data as Record<string, unknown>;
  const list = extractList(payload, listKeys);

  if (!list) {
    throw new Error(`Não foi possível obter a lista de ${errorLabel} da API.`);
  }

  const meta = extractMeta(payload);

  const total =
    // `totalItems` é o campo do contrato do StockFlow-api (PaginationMeta).
    getNumberField(meta, ["totalItems", "total", "totalElements", "count"]) ??
    getNumberField(payload, ["totalItems", "total", "totalElements", "count"]) ??
    list.length;

  const page =
    getNumberField(meta, ["page", "currentPage"]) ??
    getNumberField(payload, ["page", "currentPage"]) ??
    options.filters?.page;

  const limit =
    getNumberField(meta, ["limit", "pageSize", "size", "perPage"]) ??
    getNumberField(payload, ["limit", "pageSize", "size", "perPage"]) ??
    options.filters?.limit;

  const totalPages =
    getNumberField(meta, ["totalPages", "pageCount"]) ??
    getNumberField(payload, ["totalPages", "pageCount"]) ??
    (limit && limit > 0 ? Math.max(1, Math.ceil(total / limit)) : undefined);

  return {
    data: list.map(normalizeItem),
    total,
    page,
    limit,
    totalPages,
  };
}
