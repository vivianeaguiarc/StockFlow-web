import { downloadBlob } from "@/features/export/utils/download-file";
import { formatExportCell } from "@/features/export/utils/format-cell";
import type { ExportSheet } from "@/features/export/utils/types";

/**
 * Caracteres que fazem Excel, LibreOffice e Google Sheets lerem a célula como
 * fórmula (OWASP "CSV Injection"). Tabulação e retorno de carro no início
 * também abrem a célula para interpretação em alguns programas.
 */
const FORMULA_TRIGGER = /^[=+\-@\t\r]/;

/**
 * Número puro, com sinal e separadores (`-5`, `+1.000`, `12,5`): não é fórmula
 * e não deve ganhar apóstrofo, ou quantidades exportadas virariam texto.
 */
const PLAIN_NUMBER = /^[+-]?[\d.,]+$/;

/**
 * Impede que um valor vindo de dados do usuário (nome de produto, motivo,
 * metadados) seja executado como fórmula ao abrir o CSV. O apóstrofo inicial
 * faz a planilha tratar a célula como texto e não aparece no conteúdo exibido.
 * O teste considera também o primeiro caractere depois de espaços, que alguns
 * programas descartam antes de interpretar.
 */
export function neutralizeFormula(value: string): string {
  if (PLAIN_NUMBER.test(value)) return value;
  if (FORMULA_TRIGGER.test(value) || FORMULA_TRIGGER.test(value.trimStart())) {
    return `'${value}`;
  }

  return value;
}

export function escapeCsvField(value: string): string {
  const safe = neutralizeFormula(value);

  if (/[",;\n\r]/.test(safe)) {
    return `"${safe.replace(/"/g, '""')}"`;
  }

  return safe;
}

export function buildCsv(sheet: ExportSheet): string {
  const headerLine = sheet.columns.map((column) => escapeCsvField(column.header)).join(",");
  const bodyLines = sheet.rows.map((row) =>
    sheet.columns.map((column) => escapeCsvField(formatExportCell(row[column.key]))).join(","),
  );

  return [headerLine, ...bodyLines].join("\r\n");
}

export function exportToCsv(sheet: ExportSheet): void {
  const blob = new Blob(["﻿", buildCsv(sheet)], { type: "text/csv;charset=utf-8;" });

  downloadBlob(blob, `${sheet.filename}.csv`);
}
