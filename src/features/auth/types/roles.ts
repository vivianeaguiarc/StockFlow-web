export const APP_ROLES = ["ADMIN", "MANAGER", "OPERATOR"] as const;

export type AppRole = (typeof APP_ROLES)[number];

export const ROLE_LABELS: Record<AppRole, string> = {
  ADMIN: "Admin",
  MANAGER: "Gestor",
  OPERATOR: "Operador",
};

const ROLE_ALIASES: Record<string, AppRole> = {
  ADMIN: "ADMIN",
  MANAGER: "MANAGER",
  OPERATOR: "OPERATOR",
  ADMINISTRATOR: "ADMIN",
  GESTOR: "MANAGER",
  OPERADOR: "OPERATOR",
};

/** Normaliza strings de role vindas da API (`Admin`, `admin`, `MANAGER`, etc.). */
export function normalizeRole(role?: string | null): AppRole | null {
  if (!role?.trim()) return null;

  const key = role.trim().toUpperCase().replace(/\s+/g, "_");
  return ROLE_ALIASES[key] ?? null;
}
