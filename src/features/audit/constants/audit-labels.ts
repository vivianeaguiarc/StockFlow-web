import type { AuditAction, AuditEntity } from "@/features/audit/types/audit";

/**
 * Todas as ações do contrato. O `Record` exige uma entrada para cada valor do
 * spec: uma ação nova no backend deixa de compilar até ganhar rótulo.
 */
const ACTION_ORDER: Record<AuditAction, number> = {
  CREATE: 0,
  UPDATE: 1,
  DELETE: 2,
  CREATE_PRODUCT: 3,
  UPDATE_PRODUCT: 4,
  DELETE_PRODUCT: 5,
  STOCK_ENTRY: 6,
  STOCK_EXIT: 7,
  STOCK_ADJUSTMENT: 8,
  CREATE_STOCK_MOVEMENT: 9,
  CREATE_USER: 10,
  UPDATE_USER: 11,
  DELETE_USER: 12,
  CREATE_COMPANY: 13,
  UPDATE_COMPANY: 14,
  DELETE_COMPANY: 15,
  LOGIN: 16,
  LOGOUT: 17,
  REFRESH: 18,
  REFRESH_TOKEN: 19,
};

export const AUDIT_ACTION_VALUES = (Object.keys(ACTION_ORDER) as AuditAction[]).sort(
  (a, b) => ACTION_ORDER[a] - ACTION_ORDER[b],
);

/** Entidades filtráveis (sem `OTHER`, que não corresponde a nenhum valor do backend). */
export const AUDIT_ENTITY_VALUES: Exclude<AuditEntity, "OTHER">[] = [
  "PRODUCT",
  "CATEGORY",
  "INVENTORY_MOVEMENT",
  "SUPPLIER",
  "USER",
  "COMPANY",
];

/** @deprecated Use i18n keys under audit.actions instead */
export const AUDIT_ACTION_LABELS: Record<AuditAction, string> = {
  CREATE: "Criação",
  UPDATE: "Atualização",
  DELETE: "Exclusão",
  CREATE_PRODUCT: "Produto criado",
  UPDATE_PRODUCT: "Produto atualizado",
  DELETE_PRODUCT: "Produto excluído",
  STOCK_ENTRY: "Entrada de estoque",
  STOCK_EXIT: "Saída de estoque",
  STOCK_ADJUSTMENT: "Ajuste de estoque",
  CREATE_STOCK_MOVEMENT: "Movimentação de estoque",
  CREATE_USER: "Usuário criado",
  UPDATE_USER: "Usuário atualizado",
  DELETE_USER: "Usuário excluído",
  CREATE_COMPANY: "Empresa criada",
  UPDATE_COMPANY: "Empresa atualizada",
  DELETE_COMPANY: "Empresa excluída",
  LOGIN: "Login",
  LOGOUT: "Logout",
  REFRESH: "Renovação de sessão",
  REFRESH_TOKEN: "Renovação de token",
};

/** @deprecated Use i18n keys under audit.entities instead */
export const AUDIT_ENTITY_LABELS: Record<AuditEntity, string> = {
  PRODUCT: "Produto",
  CATEGORY: "Categoria",
  INVENTORY_MOVEMENT: "Movimentação de estoque",
  USER: "Usuário",
  COMPANY: "Empresa",
  SUPPLIER: "Fornecedor",
  OTHER: "Outro",
};

/** @deprecated Use i18n keys under audit.actions instead */
export function getAuditActionLabel(action: AuditAction): string {
  return AUDIT_ACTION_LABELS[action];
}

/** @deprecated Use i18n keys under audit.entities instead */
export function getAuditEntityLabel(entity: AuditEntity): string {
  return AUDIT_ENTITY_LABELS[entity];
}
