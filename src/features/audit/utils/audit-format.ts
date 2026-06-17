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

export function getAuditActionBadgeVariant(
  action: AuditLog["action"],
): "success" | "warning" | "danger" | "info" | "secondary" | "default" {
  switch (action) {
    case "CREATE":
      return "success";
    case "UPDATE":
      return "info";
    case "DELETE":
      return "danger";
    case "LOGIN":
    case "LOGOUT":
      return "secondary";
    case "EXPORT":
      return "warning";
    default:
      return "default";
  }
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
