import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";

import { formatExportCell } from "@/features/export/utils/format-cell";
import type { ExportSheet } from "@/features/export/utils/types";

export type ExportPdfOptions = {
  isDarkMode?: boolean;
};

export function exportToPdf(sheet: ExportSheet, options: ExportPdfOptions = {}): void {
  const isDarkMode = options.isDarkMode ?? false;
  const orientation = sheet.columns.length > 6 ? "landscape" : "portrait";
  const doc = new jsPDF({ orientation, unit: "mm", format: "a4" });

  const pageTextColor: [number, number, number] = isDarkMode ? [226, 232, 240] : [15, 23, 42];
  const headFill: [number, number, number] = isDarkMode ? [30, 41, 59] : [37, 99, 235];
  const alternateFill: [number, number, number] = isDarkMode ? [30, 30, 30] : [248, 250, 252];

  doc.setTextColor(...pageTextColor);
  doc.setFontSize(14);
  doc.text(sheet.title, 14, 16);

  doc.setFontSize(9);
  doc.text(`Gerado em ${new Date().toLocaleString("pt-BR")}`, 14, 22);
  doc.text(`Registros: ${sheet.rows.length}`, 14, 27);

  const head = [sheet.columns.map((column) => column.header)];
  const body = sheet.rows.map((row) =>
    sheet.columns.map((column) => formatExportCell(row[column.key])),
  );

  autoTable(doc, {
    head,
    body,
    startY: 32,
    styles: {
      fontSize: 8,
      cellPadding: 2,
      textColor: pageTextColor,
    },
    headStyles: {
      fillColor: headFill,
      textColor: [255, 255, 255],
      fontStyle: "bold",
    },
    alternateRowStyles: {
      fillColor: alternateFill,
    },
    margin: { left: 14, right: 14 },
  });

  doc.save(`${sheet.filename}.pdf`);
}
