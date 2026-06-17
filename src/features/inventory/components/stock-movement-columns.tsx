"use client";

import type { ColumnDef } from "@tanstack/react-table";
import { useLocale, useTranslations } from "next-intl";
import { useMemo } from "react";

import { Badge, DataTableColumnHeader } from "@/components/ui";
import type { StockMovement } from "@/features/inventory/types/stock-movement";
import {
  formatMovementDate,
  movementTypeBadgeVariant,
} from "@/features/inventory/utils/stock-movement-list";

function formatQuantity(movement: StockMovement, locale: string): string {
  if (movement.movementType === "ADJUSTMENT") {
    return movement.quantity.toLocaleString(locale);
  }

  const prefix = movement.movementType === "ENTRY" ? "+" : "-";
  return `${prefix}${movement.quantity.toLocaleString(locale)}`;
}

export function useStockMovementColumns(): ColumnDef<StockMovement, unknown>[] {
  const t = useTranslations("inventory");
  const tTable = useTranslations("common.table");
  const locale = useLocale();

  return useMemo(
    () => [
      {
        id: "createdAt",
        accessorFn: (row) => row.createdAt ?? "",
        header: ({ column }) => <DataTableColumnHeader column={column} title={tTable("date")} />,
        cell: ({ row }) => (
          <span className="whitespace-nowrap text-muted-foreground">
            {formatMovementDate(row.original.createdAt, locale)}
          </span>
        ),
        sortingFn: "datetime",
        meta: { hideOnMobile: true },
      },
      {
        id: "productName",
        accessorFn: (row) => row.productName ?? "",
        header: ({ column }) => <DataTableColumnHeader column={column} title={tTable("name")} />,
        cell: ({ row }) => (
          <div className="flex flex-col gap-0.5">
            <span className="font-medium text-foreground">
              {row.original.productName ?? t("productFallback")}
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
        header: ({ column }) => <DataTableColumnHeader column={column} title={tTable("type")} />,
        cell: ({ row }) => (
          <Badge variant={movementTypeBadgeVariant[row.original.movementType]} dot>
            {t(`movementTypes.${row.original.movementType}`)}
          </Badge>
        ),
      },
      {
        accessorKey: "quantity",
        header: ({ column }) => (
          <DataTableColumnHeader column={column} title={tTable("quantity")} className="ml-auto" />
        ),
        cell: ({ row }) => (
          <span className="font-medium tabular-nums">{formatQuantity(row.original, locale)}</span>
        ),
        meta: { align: "right" },
      },
      {
        accessorKey: "reason",
        header: ({ column }) => <DataTableColumnHeader column={column} title={tTable("reason")} />,
        cell: ({ row }) => (
          <span className="max-w-xs truncate text-muted-foreground">
            {row.original.reason?.trim() || tTable("noData")}
          </span>
        ),
        meta: { hideOnMobile: true },
      },
      {
        accessorKey: "newQuantity",
        header: ({ column }) => (
          <DataTableColumnHeader column={column} title={tTable("balance")} className="ml-auto" />
        ),
        cell: ({ row }) => (
          <span className="tabular-nums text-muted-foreground">
            {row.original.newQuantity !== undefined
              ? row.original.newQuantity.toLocaleString(locale)
              : tTable("noData")}
          </span>
        ),
        meta: { align: "right", hideOnMobile: true },
      },
    ],
    [locale, t, tTable],
  );
}
