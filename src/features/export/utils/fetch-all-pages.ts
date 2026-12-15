/** Maior `limit` aceito pelas listagens da API. */
export const EXPORT_PAGE_SIZE = 100;

/**
 * Teto de páginas por exportação (até 1.000 linhas). A API limita cada IP a
 * 100 requisições a cada 15 minutos por padrão (`RATE_LIMIT_GLOBAL_MAX`);
 * uma exportação maior consumiria a cota do usuário para o resto da sessão.
 */
export const EXPORT_MAX_PAGES = 10;

export type PageResult<T> = { data: T[]; total?: number };

export type CollectedRows<T> = {
  items: T[];
  /** Total que a API informa para os filtros, mesmo além do teto. */
  total: number;
};

/**
 * Lê todas as páginas de uma listagem com os mesmos filtros. A primeira página
 * informa o total; as demais são pedidas em paralelo, até `maxPages`.
 */
export async function fetchAllPages<T>(
  fetchPage: (page: number, limit: number) => Promise<PageResult<T>>,
  { pageSize = EXPORT_PAGE_SIZE, maxPages = EXPORT_MAX_PAGES } = {},
): Promise<CollectedRows<T>> {
  const first = await fetchPage(1, pageSize);
  const total = first.total ?? first.data.length;
  const pagesToFetch = Math.min(Math.max(1, Math.ceil(total / pageSize)), maxPages);

  const rest = await Promise.all(
    Array.from({ length: pagesToFetch - 1 }, (_, index) => fetchPage(index + 2, pageSize)),
  );

  return { items: [first, ...rest].flatMap((page) => page.data), total };
}
