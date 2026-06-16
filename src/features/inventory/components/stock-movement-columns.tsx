"use client";

import type { ColumnDef } from "@tanstack/react-table";

import { Badge, DataTableColumnHeader } from "@/components/ui";
import type { StockMovement } from "@/features/inventory/types/stock-movement";
import {
  formatMovementDate,
  movementTypeBadgeVariant,
  movementTypeLabels,
} from "@/features/inventory/utils/stock-movement-list";

function formatQuantity(movement: StockMovement): string {
  if (movement.movementType === "ADJUSTMENT") {
    return movement.quantity.toLocaleString("pt-BR");
  }

  const prefix = movement.movementType === "ENTRY" ? "+" : "-";
  return `${prefix}${movement.quantity.toLocaleString("pt-BR")}`;
}

export function getStockMovementColumns(): ColumnDef<StockMovement, unknown>[] {
  return [
    {
      id: "createdAt",
      accessorFn: (row) => row.createdAt ?? "",
      header: ({ column }) => <DataTableColumnHeader column={column} title="Data" />,
      cell: ({ row }) => (
        <span className="whitespace-nowrap text-muted-foreground">
          {formatMovementDate(row.original.createdAt)}
        </span>
      ),
      sortingFn: "datetime",
    },
    {
      id: "productName",
      accessorFn: (row) => row.productName ?? "",
      header: ({ column }) => <DataTableColumnHeader column={column} title="Produto" />,
      cell: ({ row }) => (
        <div className="flex flex-col gap-0.5">
          <span className="font-medium text-foreground">
            {row.original.productName ?? "Produto"}
          </span>
          {row.original.productSku ? (
            <code className="font-mono text-xs text-muted-foreground">
              {row.original.productSku}
            </code>
          ) : null}
        </div>
      ),
    },
    {
      accessorKey: "movementType",
      header: ({ column }) => <DataTableColumnHeader column={column} title="Tipo" />,
      cell: ({ row }) => (
        <Badge variant={movementTypeBadgeVariant[row.original.movementType]} dot>
          {movementTypeLabels[row.original.movementType]}
        </Badge>
      ),
    },
    {
      accessorKey: "quantity",
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Quantidade" className="ml-auto" />
      ),
      cell: ({ row }) => (
        <span className="font-medium tabular-nums">{formatQuantity(row.original)}</span>
      ),
      meta: { align: "right" },
    },
    {
      accessorKey: "reason",
      header: ({ column }) => <DataTableColumnHeader column={column} title="Motivo" />,
      cell: ({ row }) => (
        <span className="max-w-xs truncate text-muted-foreground">
          {row.original.reason?.trim() || "—"}
        </span>
      ),
    },
    {
      accessorKey: "newQuantity",
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Saldo" className="ml-auto" />
      ),
      cell: ({ row }) => (
        <span className="tabular-nums text-muted-foreground">
          {row.original.newQuantity !== undefined
            ? row.original.newQuantity.toLocaleString("pt-BR")
            : "—"}
        </span>
      ),
      meta: { align: "right" },
    },
  ];
}
