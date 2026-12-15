/**
 * Rotas canônicas da API StockFlow (v1).
 * Base URL: `NEXT_PUBLIC_API_URL` (ex.: https://...onrender.com/api).
 */
export const API_PATHS = {
  auth: {
    login: "/v1/auth/login",
    logout: "/v1/auth/logout",
    register: "/v1/auth/register",
    me: "/v1/me",
  },
  products: "/v1/products",
  categories: "/v1/categories",
  inventory: {
    movements: "/v1/inventory/movements",
  },
  dashboard: {
    summary: "/v1/dashboard/summary",
    lowStockProducts: "/v1/dashboard/low-stock-products",
    recentMovements: "/v1/dashboard/recent-movements",
  },
  audit: {
    logs: "/v1/audit-logs",
  },
  companies: {
    /** Empresa do usuário autenticado (o backend resolve pelo companyId do JWT). */
    me: "/v1/companies/me",
  },
} as const;
