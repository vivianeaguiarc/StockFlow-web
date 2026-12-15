import type { components } from "@/types/api/stockflow-api";

/**
 * Ação registrada pelo backend, exatamente como no contrato. Ações compostas
 * (`CREATE_PRODUCT`, `STOCK_ENTRY`...) são exibidas com rótulo próprio em vez
 * de virarem "Outra".
 */
export type AuditAction = NonNullable<components["schemas"]["AuditLog"]["action"]>;

/**
 * Entidade exibida na interface. O contrato usa texto livre ("Product",
 * "StockMovement"...); a tradução fica em `audit-normalizer.ts`. `OTHER` cobre
 * entidades que a interface ainda não conhece e não é oferecida como filtro.
 */
export type AuditEntity =
  | "PRODUCT"
  | "CATEGORY"
  | "INVENTORY_MOVEMENT"
  | "USER"
  | "COMPANY"
  | "SUPPLIER"
  | "OTHER";

export type AuditLog = {
  id: string;
  action: AuditAction;
  entity: AuditEntity;
  entityId?: string;
  userId?: string;
  /** Não vem no contrato de auditoria; só o modo demo o preenche. */
  userName?: string;
  companyId?: string;
  metadata?: Record<string, unknown>;
  ipAddress?: string;
  userAgent?: string;
  createdAt: string;
};

export type AuditLogResponse = {
  data: AuditLog[];
  total?: number;
  page?: number;
  limit?: number;
  totalPages?: number;
};
