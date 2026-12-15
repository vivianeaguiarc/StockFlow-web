"use client";

import type { ColumnDef } from "@tanstack/react-table";
import { useLocale, useTranslations } from "next-intl";
import { useMemo } from "react";

import { Badge, Button, DataTableColumnHeader } from "@/components/ui";
import type { Product, ProductStatus } from "@/features/products/types/product";

const statusVariant: Record<ProductStatus, "success" | "secondary" | "warning" | "danger"> = {
  active: "success",
  inactive: "secondary",
  low_stock: "warning",
  out_of_stock: "danger",
};

export type ProductColumnActions = {
  onEdit?: (product: Product) => void;
  onDelete?: (product: Product) => void;
};

export function useProductColumns({
  onEdit,
  onDelete,
}: ProductColumnActions): ColumnDef<Product, unknown>[] {
  const locale = useLocale();
  const t = useTranslations("products");
  const tTable = useTranslations("common.table");

  return useMemo(
    () => [
      {
        accessorKey: "name",
        header: ({ column }) => <DataTableColumnHeader column={column} title={tTable("name")} />,
        cell: ({ row }) => <span className="font-medium text-foreground">{row.original.name}</span>,
      },
      {
        accessorKey: "sku",
        header: ({ column }) => <DataTableColumnHeader column={column} title="SKU" />,
        cell: ({ row }) => (
          <code className="rounded-md bg-muted px-2 py-1 font-mono text-xs text-muted-foreground">
            {row.original.sku}
          </code>
        ),
        meta: { hideOnMobile: true },
      },
      {
        accessorKey: "category",
        header: ({ column }) => (
          <DataTableColumnHeader column={column} title={tTable("category")} />
        ),
        cell: ({ row }) => (
          <span className="text-muted-foreground">{row.original.category ?? "—"}</span>
        ),
        meta: { hideOnMobile: true },
      },
      {
        accessorKey: "quantity",
        header: ({ column }) => (
          <DataTableColumnHeader column={column} title={tTable("quantity")} className="ml-auto" />
        ),
        cell: ({ row }) => (
          <span className="font-medium tabular-nums">
            {row.original.quantity.toLocaleString(locale)}
          </span>
        ),
        meta: { align: "right" },
      },
      {
        accessorKey: "status",
        header: ({ column }) => <DataTableColumnHeader column={column} title={tTable("status")} />,
        cell: ({ row }) => (
          <Badge variant={statusVariant[row.original.status]} dot>
            {t(`status.${row.original.status}`)}
          </Badge>
        ),
      },
      {
        id: "actions",
        enableSorting: false,
        header: () => <span className="sr-only">{tTable("actions")}</span>,
        cell: ({ row }) => {
          const product = row.original;

          return (
            <div className="flex justify-end gap-1">
              {onEdit ? (
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="min-h-10 px-3"
                  onClick={() => onEdit(product)}
                  aria-label={tTable("editAria", { name: product.name })}
                >
                  {tTable("edit")}
                </Button>
              ) : null}
              {onDelete ? (
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="min-h-10 px-3 text-destructive hover:bg-destructive/10 hover:text-destructive"
                  onClick={() => onDelete(product)}
                  aria-label={tTable("deleteAria", { name: product.name })}
                >
                  {tTable("delete")}
                </Button>
              ) : null}
            </div>
          );
        },
        meta: { align: "right" },
      },
    ],
    [locale, onDelete, onEdit, t, tTable],
  );
}
