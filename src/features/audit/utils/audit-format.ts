import type { AuditLog } from "@/features/audit/types/audit";

export function formatAuditDateTime(value: string, locale = "pt-BR"): string {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return value;
  }

  return new Intl.DateTimeFormat(locale, {
    dateStyle: "short",
    timeStyle: "medium",
  }).format(date);
}

export function formatAuditMetadata(
  metadata?: Record<string, unknown>,
  emptyLabel = "Nenhum metadado registrado.",
): string {
  if (!metadata || Object.keys(metadata).length === 0) {
    return emptyLabel;
  }

  try {
    return JSON.stringify(metadata, null, 2);
  } catch {
    return String(metadata);
  }
}

export function getAuditUserLabel(log: AuditLog): string {
  if (log.userName?.trim()) return log.userName.trim();
  if (log.userId) return `Usuário ${log.userId}`;
  return "Sistema";
}

type AuditBadgeVariant = "success" | "warning" | "danger" | "info" | "secondary" | "default";

/** Exaustivo sobre as ações do contrato: criação verde, alteração azul, remoção vermelha. */
const ACTION_BADGE_VARIANT: Record<AuditLog["action"], AuditBadgeVariant> = {
  CREATE: "success",
  CREATE_PRODUCT: "success",
  CREATE_USER: "success",
  CREATE_COMPANY: "success",
  CREATE_STOCK_MOVEMENT: "success",
  STOCK_ENTRY: "success",
  UPDATE: "info",
  UPDATE_PRODUCT: "info",
  UPDATE_USER: "info",
  UPDATE_COMPANY: "info",
  STOCK_ADJUSTMENT: "warning",
  DELETE: "danger",
  DELETE_PRODUCT: "danger",
  DELETE_USER: "danger",
  DELETE_COMPANY: "danger",
  STOCK_EXIT: "danger",
  LOGIN: "secondary",
  LOGOUT: "secondary",
  REFRESH: "secondary",
  REFRESH_TOKEN: "secondary",
};

export function getAuditActionBadgeVariant(action: AuditLog["action"]): AuditBadgeVariant {
  return ACTION_BADGE_VARIANT[action];
}

export function getAuditPageRange(page: number, limit: number, total: number) {
  if (total <= 0) {
    return { from: 0, to: 0, total: 0 };
  }

  const from = (page - 1) * limit + 1;
  const to = Math.min(page * limit, total);

  return { from, to, total };
}

export function getAuditTotalPages(total: number, limit: number, apiTotalPages?: number) {
  if (apiTotalPages && apiTotalPages > 0) return apiTotalPages;
  if (limit <= 0) return 1;

  return Math.max(1, Math.ceil(total / limit));
}
