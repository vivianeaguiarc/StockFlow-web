import type { Category, CategoryStatus } from "@/features/categories/types/category";
import { formatExportTimestamp } from "@/features/export/utils/download-file";
import type { ExportSheet } from "@/features/export/utils/types";

const categoryStatusLabels: Record<CategoryStatus, string> = {
  active: "Ativa",
  inactive: "Inativa",
};

export function buildCategoriesExportSheet(categories: Category[]): ExportSheet {
  return {
    title: "Categorias — StockFlow",
    filename: `stockflow-categorias-${formatExportTimestamp()}`,
    columns: [
      { key: "name", header: "Nome" },
      { key: "description", header: "Descrição" },
      { key: "status", header: "Status" },
    ],
    rows: categories.map((category) => ({
      name: category.name,
      description: category.description?.trim() || "—",
      status: categoryStatusLabels[category.status],
    })),
  };
}
