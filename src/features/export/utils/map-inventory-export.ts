import { formatExportTimestamp } from "@/features/export/utils/download-file";
import type { ExportSheet } from "@/features/export/utils/types";
import type { StockMovement } from "@/features/inventory/types/stock-movement";
import {
  formatMovementDate,
  movementTypeLabels,
} from "@/features/inventory/utils/stock-movement-list";

function formatMovementQuantity(movement: StockMovement): string {
  if (movement.movementType === "ADJUSTMENT") {
    return movement.quantity.toLocaleString("pt-BR");
  }

  const prefix = movement.movementType === "ENTRY" ? "+" : "-";
  return `${prefix}${movement.quantity.toLocaleString("pt-BR")}`;
}

export function buildInventoryExportSheet(movements: StockMovement[]): ExportSheet {
  return {
    title: "Movimentações de estoque — StockFlow",
    filename: `stockflow-estoque-${formatExportTimestamp()}`,
    columns: [
      { key: "createdAt", header: "Data" },
      { key: "productName", header: "Produto" },
      { key: "productSku", header: "SKU" },
      { key: "movementType", header: "Tipo" },
      { key: "quantity", header: "Quantidade" },
      { key: "previousQuantity", header: "Qtd. anterior" },
      { key: "newQuantity", header: "Qtd. nova" },
      { key: "reason", header: "Motivo" },
    ],
    rows: movements.map((movement) => ({
      createdAt: formatMovementDate(movement.createdAt),
      productName: movement.productName ?? "—",
      productSku: movement.productSku ?? "—",
      movementType: movementTypeLabels[movement.movementType],
      quantity: formatMovementQuantity(movement),
      previousQuantity:
        movement.previousQuantity !== undefined
          ? movement.previousQuantity.toLocaleString("pt-BR")
          : "—",
      newQuantity:
        movement.newQuantity !== undefined ? movement.newQuantity.toLocaleString("pt-BR") : "—",
      reason: movement.reason?.trim() || "—",
    })),
  };
}
