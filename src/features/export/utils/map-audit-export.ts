import { getAuditActionLabel, getAuditEntityLabel } from "@/features/audit/constants/audit-labels";
import type { AuditLog } from "@/features/audit/types/audit";
import { formatAuditDateTime, getAuditUserLabel } from "@/features/audit/utils/audit-format";
import { formatExportTimestamp } from "@/features/export/utils/download-file";
import type { ExportSheet } from "@/features/export/utils/types";

export function buildAuditExportSheet(logs: AuditLog[]): ExportSheet {
  return {
    title: "Auditoria — StockFlow",
    filename: `stockflow-auditoria-${formatExportTimestamp()}`,
    columns: [
      { key: "action", header: "Ação" },
      { key: "entity", header: "Entidade" },
      { key: "entityId", header: "ID entidade" },
      { key: "user", header: "Usuário" },
      { key: "ipAddress", header: "IP" },
      { key: "createdAt", header: "Data" },
    ],
    rows: logs.map((log) => ({
      action: getAuditActionLabel(log.action),
      entity: getAuditEntityLabel(log.entity),
      entityId: log.entityId ?? "—",
      user: getAuditUserLabel(log),
      ipAddress: log.ipAddress ?? "—",
      createdAt: formatAuditDateTime(log.createdAt),
    })),
  };
}
