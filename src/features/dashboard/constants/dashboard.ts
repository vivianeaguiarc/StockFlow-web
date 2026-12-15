/** Tamanho de página usado para ler o catálogo: o máximo que a API aceita em `limit`. */
export const DASHBOARD_CATALOG_PAGE_SIZE = 100;

/**
 * Teto de páginas do catálogo lidas pelo dashboard (até 1.000 produtos).
 * Acima disso, os gráficos usam uma amostra e o card de valor estimado não aparece.
 */
export const DASHBOARD_CATALOG_MAX_PAGES = 10;

/** Quantidade de movimentações exibidas no card de atividades recentes. */
export const DASHBOARD_RECENT_MOVEMENTS_LIMIT = 10;

/** Movimentações usadas nos gráficos (o máximo aceito em `limit` pela API). */
export const DASHBOARD_CHART_MOVEMENTS_LIMIT = 100;

/** Alertas exibidos no card; o restante fica acessível pela listagem filtrada. */
export const DASHBOARD_STOCK_ALERTS_DISPLAY_LIMIT = 8;

/** Máximo de produtos exibidos no gráfico de baixo estoque. */
export const DASHBOARD_LOW_STOCK_CHART_LIMIT = 8;

/** Top produtos no gráfico executivo de movimentação. */
export const DASHBOARD_EXECUTIVE_TOP_PRODUCTS_LIMIT = 5;
