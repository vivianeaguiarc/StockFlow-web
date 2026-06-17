export type ExportCellValue = string | number | null | undefined;

export type ExportRow = Record<string, ExportCellValue>;

export type ExportColumn = {
  key: string;
  header: string;
};

export type ExportSheet = {
  title: string;
  filename: string;
  columns: ExportColumn[];
  rows: ExportRow[];
};

export type ExportFormat = "csv" | "xlsx" | "pdf";
