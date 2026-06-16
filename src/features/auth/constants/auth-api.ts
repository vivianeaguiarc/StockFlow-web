/**
 * Rotas de autenticação relativas a `NEXT_PUBLIC_API_URL`.
 * A base já inclui `/api` (ex.: https://...onrender.com/api).
 */
export const AUTH_API_PATHS = {
  login: "/auth/login",
  logout: "/auth/logout",
  me: "/v1/me",
} as const;
