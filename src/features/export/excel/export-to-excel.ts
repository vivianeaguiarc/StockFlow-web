import * as XLSX from "xlsx";

import { downloadBlob } from "@/features/export/utils/download-file";
import { formatExportCell } from "@/features/export/utils/format-cell";
import type { ExportSheet } from "@/features/export/utils/types";

export function exportToExcel(sheet: ExportSheet): void {
  const worksheetData = [
    sheet.columns.map((column) => column.header),
    ...sheet.rows.map((row) => sheet.columns.map((column) => formatExportCell(row[column.key]))),
  ];

  const worksheet = XLSX.utils.aoa_to_sheet(worksheetData);
  const workbook = XLSX.utils.book_new();
  const sheetName = sheet.title.slice(0, 31) || "Dados";

  XLSX.utils.book_append_sheet(workbook, worksheet, sheetName);

  const buffer = XLSX.write(workbook, { bookType: "xlsx", type: "array" });
  const blob = new Blob([buffer], {
    type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  });

  downloadBlob(blob, `${sheet.filename}.xlsx`);
}
