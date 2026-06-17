import type { AuditAction, AuditEntity } from "@/features/audit/types/audit";

export const AUDIT_ACTION_VALUES: AuditAction[] = [
  "CREATE",
  "UPDATE",
  "DELETE",
  "LOGIN",
  "LOGOUT",
  "READ",
  "EXPORT",
  "OTHER",
];

export const AUDIT_ENTITY_VALUES: AuditEntity[] = [
  "PRODUCT",
  "CATEGORY",
  "INVENTORY_MOVEMENT",
  "USER",
  "AUTH",
  "COMPANY",
  "OTHER",
];

/** @deprecated Use i18n keys under audit.actions instead */
export const AUDIT_ACTION_LABELS: Record<AuditAction, string> = {
  CREATE: "Criação",
  UPDATE: "Atualização",
  DELETE: "Exclusão",
  LOGIN: "Login",
  LOGOUT: "Logout",
  READ: "Consulta",
  EXPORT: "Exportação",
  OTHER: "Outra",
};

/** @deprecated Use i18n keys under audit.entities instead */
export const AUDIT_ENTITY_LABELS: Record<AuditEntity, string> = {
  PRODUCT: "Produto",
  CATEGORY: "Categoria",
  INVENTORY_MOVEMENT: "Movimentação de estoque",
  USER: "Usuário",
  AUTH: "Autenticação",
  COMPANY: "Empresa",
  OTHER: "Outro",
};

/** @deprecated Use i18n keys under audit.actions instead */
export function getAuditActionLabel(action: AuditAction): string {
  return AUDIT_ACTION_LABELS[action] ?? action;
}

/** @deprecated Use i18n keys under audit.entities instead */
export function getAuditEntityLabel(entity: AuditEntity): string {
  return AUDIT_ENTITY_LABELS[entity] ?? entity;
}
