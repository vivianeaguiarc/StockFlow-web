import { downloadBlob } from "@/features/export/utils/download-file";
import { formatExportCell } from "@/features/export/utils/format-cell";
import type { ExportSheet } from "@/features/export/utils/types";

function escapeCsvField(value: string): string {
  if (/[",\n\r]/.test(value)) {
    return `"${value.replace(/"/g, '""')}"`;
  }

  return value;
}

export function exportToCsv(sheet: ExportSheet): void {
  const headerLine = sheet.columns.map((column) => escapeCsvField(column.header)).join(",");
  const bodyLines = sheet.rows.map((row) =>
    sheet.columns.map((column) => escapeCsvField(formatExportCell(row[column.key]))).join(","),
  );

  const csv = [headerLine, ...bodyLines].join("\r\n");
  const blob = new Blob(["\uFEFF", csv], { type: "text/csv;charset=utf-8;" });

  downloadBlob(blob, `${sheet.filename}.csv`);
}
