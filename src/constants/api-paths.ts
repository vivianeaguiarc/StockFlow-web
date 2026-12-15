import type { paths } from "@/types/api/stockflow-api";

/**
 * Caminhos declarados no contrato OpenAPI do StockFlow-api, sem o prefixo
 * `/api` (que já faz parte de `NEXT_PUBLIC_API_URL`).
 * Ex.: `/api/v1/products` no spec vira `/v1/products` aqui.
 */
export type ApiPath = keyof paths extends infer SpecPath
  ? SpecPath extends `/api${infer ClientPath}`
    ? ClientPath
    : never
  : never;

type ApiPathTree = { readonly [key: string]: ApiPath | ApiPathTree };

/**
 * Rotas canônicas da API StockFlow (v1).
 * Base URL: `NEXT_PUBLIC_API_URL` (ex.: https://...onrender.com/api).
 *
 * O `satisfies` faz o TypeScript recusar qualquer caminho que não exista no
 * contrato (`openapi/stockflow-api.json`). Rotas com parâmetro, como
 * `/v1/products/{id}`, são montadas a partir da base (`${API_PATHS.products}/${id}`).
 */
export const API_PATHS = {
  auth: {
    login: "/v1/auth/login",
    logout: "/v1/auth/logout",
    refresh: "/v1/auth/refresh",
    register: "/v1/auth/register",
    me: "/v1/me",
  },
  products: "/v1/products",
  categories: "/v1/categories",
  /**
   * Histórico de movimentações da empresa. A criação é por produto:
   * `${API_PATHS.products}/${productId}/stock-movements`.
   * (`/v1/inventory/movements` está depreciado no backend e restrito a ADMIN/MANAGER.)
   */
  stockMovements: "/v1/stock-movements",
  dashboard: {
    summary: "/v1/dashboard/summary",
    lowStockProducts: "/v1/dashboard/low-stock-products",
    recentMovements: "/v1/dashboard/recent-movements",
  },
  audit: {
    logs: "/v1/audit/logs",
  },
  companies: {
    /** Empresa do usuário autenticado (o backend resolve pelo companyId do JWT). */
    me: "/v1/companies/me",
  },
} as const satisfies ApiPathTree;
