"use client";

import type { ColumnDef } from "@tanstack/react-table";

import { Badge, Button, DataTableColumnHeader } from "@/components/ui";
import type { Category, CategoryStatus } from "@/features/categories/types/category";

const statusConfig: Record<CategoryStatus, { label: string; variant: "success" | "secondary" }> = {
  active: { label: "Ativa", variant: "success" },
  inactive: { label: "Inativa", variant: "secondary" },
};

export type CategoryColumnActions = {
  onEdit?: (category: Category) => void;
  onDelete?: (category: Category) => void;
};

export function getCategoryColumns({
  onEdit,
  onDelete,
}: CategoryColumnActions): ColumnDef<Category, unknown>[] {
  return [
    {
      accessorKey: "name",
      header: ({ column }) => <DataTableColumnHeader column={column} title="Nome" />,
      cell: ({ row }) => <span className="font-medium text-foreground">{row.original.name}</span>,
    },
    {
      accessorKey: "description",
      header: ({ column }) => <DataTableColumnHeader column={column} title="Descrição" />,
      cell: ({ row }) => (
        <span className="max-w-xs truncate text-muted-foreground">
          {row.original.description?.trim() || "—"}
        </span>
      ),
    },
    {
      accessorKey: "status",
      header: ({ column }) => <DataTableColumnHeader column={column} title="Status" />,
      cell: ({ row }) => {
        const status = statusConfig[row.original.status];

        return (
          <Badge variant={status.variant} dot>
            {status.label}
          </Badge>
        );
      },
    },
    {
      id: "actions",
      enableSorting: false,
      header: () => <span className="sr-only">Ações</span>,
      cell: ({ row }) => {
        const category = row.original;

        return (
          <div className="flex justify-end gap-1">
            {onEdit ? (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => onEdit(category)}
                aria-label={`Editar ${category.name}`}
              >
                Editar
              </Button>
            ) : null}
            {onDelete ? (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="text-destructive hover:bg-destructive/10 hover:text-destructive"
                onClick={() => onDelete(category)}
                aria-label={`Excluir ${category.name}`}
              >
                Excluir
              </Button>
            ) : null}
          </div>
        );
      },
      meta: { align: "right" },
    },
  ];
}
