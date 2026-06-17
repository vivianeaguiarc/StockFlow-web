import type { ExportCellValue } from "@/features/export/utils/types";

export function formatExportCell(value: ExportCellValue): string {
  if (value === null || value === undefined) return "";
  if (typeof value === "number") return String(value);
  return String(value);
}
