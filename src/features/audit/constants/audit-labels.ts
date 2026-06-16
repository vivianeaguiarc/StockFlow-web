import type { AuditAction, AuditEntity } from "@/features/audit/types/audit";

export const AUDIT_ACTION_OPTIONS: { value: AuditAction; label: string }[] = [
  { value: "CREATE", label: "Criação" },
  { value: "UPDATE", label: "Atualização" },
  { value: "DELETE", label: "Exclusão" },
  { value: "LOGIN", label: "Login" },
  { value: "LOGOUT", label: "Logout" },
  { value: "READ", label: "Consulta" },
  { value: "EXPORT", label: "Exportação" },
  { value: "OTHER", label: "Outra" },
];

export const AUDIT_ENTITY_OPTIONS: { value: AuditEntity; label: string }[] = [
  { value: "PRODUCT", label: "Produto" },
  { value: "CATEGORY", label: "Categoria" },
  { value: "INVENTORY_MOVEMENT", label: "Movimentação de estoque" },
  { value: "USER", label: "Usuário" },
  { value: "AUTH", label: "Autenticação" },
  { value: "COMPANY", label: "Empresa" },
  { value: "OTHER", label: "Outro" },
];

export const AUDIT_ACTION_LABELS = Object.fromEntries(
  AUDIT_ACTION_OPTIONS.map((option) => [option.value, option.label]),
) as Record<AuditAction, string>;

export const AUDIT_ENTITY_LABELS = Object.fromEntries(
  AUDIT_ENTITY_OPTIONS.map((option) => [option.value, option.label]),
) as Record<AuditEntity, string>;

export function getAuditActionLabel(action: AuditAction): string {
  return AUDIT_ACTION_LABELS[action] ?? action;
}

export function getAuditEntityLabel(entity: AuditEntity): string {
  return AUDIT_ENTITY_LABELS[entity] ?? entity;
}
