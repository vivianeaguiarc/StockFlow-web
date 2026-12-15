import writeXlsxFile, { type SheetData } from "write-excel-file/browser";

import { downloadBlob } from "@/features/export/utils/download-file";
import { formatExportCell } from "@/features/export/utils/format-cell";
import type { ExportSheet } from "@/features/export/utils/types";

const MAX_SHEET_NAME_LENGTH = 31;
// O Excel não aceita estes caracteres no nome da aba.
const INVALID_SHEET_NAME_CHARS = /[:\\/?*[\]]/g;

export function toSheetName(title: string): string {
  const name = title.replace(INVALID_SHEET_NAME_CHARS, " ").trim().slice(0, MAX_SHEET_NAME_LENGTH);
  return name || "Dados";
}

/**
 * Monta as linhas da planilha: cabeçalho e dados, todos como texto. Células do
 * tipo texto nunca são interpretadas como fórmula pelo Excel.
 */
export function buildSheetData(sheet: ExportSheet): SheetData {
  const header = sheet.columns.map((column) => ({ value: column.header, type: String }));
  const rows = sheet.rows.map((row) =>
    sheet.columns.map((column) => ({ value: formatExportCell(row[column.key]), type: String })),
  );

  return [header, ...rows];
}

export async function exportToExcel(sheet: ExportSheet): Promise<void> {
  const blob = await writeXlsxFile(buildSheetData(sheet), {
    sheet: toSheetName(sheet.title),
  }).toBlob();

  downloadBlob(blob, `${sheet.filename}.xlsx`);
}
