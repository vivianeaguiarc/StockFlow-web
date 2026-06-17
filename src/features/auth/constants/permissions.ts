import type { AppRole } from "@/features/auth/types/roles";

/**
 * RBAC visual (authorization UI) — controla o que é exibido na interface.
 *
 * A segurança real deve permanecer no backend: tokens, policies e validação
 * em cada endpoint. Ocultar botões melhora a UX e reduz erros do usuário,
 * mas não impede chamadas diretas à API.
 */
export const PERMISSIONS = [
  "products:view",
  "products:create",
  "products:update",
  "products:delete",
  "categories:view",
  "categories:create",
  "categories:update",
  "categories:delete",
  "inventory:view",
  "inventory:create",
  "audit:view",
  "profile:view",
  "dashboard:view",
  "reports:export",
] as const;

export type Permission = (typeof PERMISSIONS)[number];

export const ROLE_PERMISSIONS: Record<AppRole, readonly Permission[]> = {
  ADMIN: PERMISSIONS,
  MANAGER: [
    "dashboard:view",
    "products:view",
    "products:create",
    "products:update",
    "categories:view",
    "categories:create",
    "categories:update",
    "inventory:view",
    "inventory:create",
    "profile:view",
    "reports:export",
  ],
  OPERATOR: [
    "dashboard:view",
    "products:view",
    "categories:view",
    "inventory:view",
    "inventory:create",
    "profile:view",
  ],
};

/** Permissão mínima para exibir cada item do menu principal. */
export const NAVIGATION_PERMISSIONS: Partial<Record<string, Permission>> = {
  "/dashboard": "dashboard:view",
  "/products": "products:view",
  "/categories": "categories:view",
  "/inventory": "inventory:view",
  "/relatorios": "dashboard:view",
  "/audit": "audit:view",
  "/notifications": "dashboard:view",
  "/configuracoes": "profile:view",
};
