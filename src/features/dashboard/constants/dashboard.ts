/** Limite alto para agregar alertas e valor de estoque a partir da listagem de produtos. */
export const DASHBOARD_PRODUCT_FETCH_LIMIT = 500;

/** Quantidade de movimentações exibidas no card de atividades recentes. */
export const DASHBOARD_RECENT_MOVEMENTS_LIMIT = 10;

/** Limite de movimentações usadas nos gráficos de analytics (agregação temporária no frontend). */
export const DASHBOARD_CHART_MOVEMENTS_LIMIT = 100;

/** Máximo de produtos exibidos no gráfico de baixo estoque. */
export const DASHBOARD_LOW_STOCK_CHART_LIMIT = 8;

/** Top produtos no gráfico executivo de movimentação. */
export const DASHBOARD_EXECUTIVE_TOP_PRODUCTS_LIMIT = 5;

/** Path do endpoint agregado de dashboard no backend. */
export const DASHBOARD_API_PATH = "/v1/dashboard/summary";
