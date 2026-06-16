"use client";

import type { ColumnDef } from "@tanstack/react-table";

import { Badge, Button, DataTableColumnHeader } from "@/components/ui";
import type { Product, ProductStatus } from "@/features/products/types/product";

const statusConfig: Record<
  ProductStatus,
  { label: string; variant: "success" | "secondary" | "warning" | "danger" }
> = {
  active: { label: "Ativo", variant: "success" },
  inactive: { label: "Inativo", variant: "secondary" },
  low_stock: { label: "Estoque baixo", variant: "warning" },
  out_of_stock: { label: "Sem estoque", variant: "danger" },
};

export type ProductColumnActions = {
  onEdit?: (product: Product) => void;
  onDelete?: (product: Product) => void;
};

export function getProductColumns({
  onEdit,
  onDelete,
}: ProductColumnActions): ColumnDef<Product, unknown>[] {
  return [
    {
      accessorKey: "name",
      header: ({ column }) => <DataTableColumnHeader column={column} title="Nome" />,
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
    },
    {
      accessorKey: "category",
      header: ({ column }) => <DataTableColumnHeader column={column} title="Categoria" />,
      cell: ({ row }) => <span className="text-muted-foreground">{row.original.category}</span>,
    },
    {
      accessorKey: "quantity",
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Quantidade" className="ml-auto" />
      ),
      cell: ({ row }) => (
        <span className="font-medium tabular-nums">
          {row.original.quantity.toLocaleString("pt-BR")}
        </span>
      ),
      meta: { align: "right" },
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
        const product = row.original;

        return (
          <div className="flex justify-end gap-1">
            {onEdit ? (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => onEdit(product)}
                aria-label={`Editar ${product.name}`}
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
                onClick={() => onDelete(product)}
                aria-label={`Excluir ${product.name}`}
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
