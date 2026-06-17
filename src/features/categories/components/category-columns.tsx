"use client";

import type { ColumnDef } from "@tanstack/react-table";
import { useTranslations } from "next-intl";
import { useMemo } from "react";

import { Badge, Button, DataTableColumnHeader } from "@/components/ui";
import type { Category, CategoryStatus } from "@/features/categories/types/category";

const statusVariant: Record<CategoryStatus, "success" | "secondary"> = {
  active: "success",
  inactive: "secondary",
};

export type CategoryColumnActions = {
  onEdit?: (category: Category) => void;
  onDelete?: (category: Category) => void;
};

export function useCategoryColumns({
  onEdit,
  onDelete,
}: CategoryColumnActions): ColumnDef<Category, unknown>[] {
  const t = useTranslations("categories");
  const tTable = useTranslations("common.table");

  return useMemo(
    () => [
      {
        accessorKey: "name",
        header: ({ column }) => <DataTableColumnHeader column={column} title={tTable("name")} />,
        cell: ({ row }) => <span className="font-medium text-foreground">{row.original.name}</span>,
      },
      {
        accessorKey: "description",
        header: ({ column }) => (
          <DataTableColumnHeader column={column} title={tTable("description")} />
        ),
        cell: ({ row }) => (
          <span className="max-w-xs truncate text-muted-foreground">
            {row.original.description?.trim() || tTable("noData")}
          </span>
        ),
        meta: { hideOnMobile: true },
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
          const category = row.original;

          return (
            <div className="flex justify-end gap-1">
              {onEdit ? (
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="min-h-10 px-3"
                  onClick={() => onEdit(category)}
                  aria-label={tTable("editAria", { name: category.name })}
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
                  onClick={() => onDelete(category)}
                  aria-label={tTable("deleteAria", { name: category.name })}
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
    [onDelete, onEdit, t, tTable],
  );
}
