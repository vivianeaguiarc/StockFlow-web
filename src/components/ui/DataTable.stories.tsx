import type { Meta, StoryObj } from "@storybook/react";
import type { ColumnDef } from "@tanstack/react-table";
import { fn } from "storybook/test";

import { Badge } from "@/components/ui/badge";
import { DataTable, type DataTableProps } from "@/components/ui/DataTable";

type ProductRow = {
  id: string;
  name: string;
  sku: string;
  quantity: number;
  status: "active" | "low_stock";
};

function ProductDataTable(props: DataTableProps<ProductRow>) {
  return <DataTable {...props} />;
}

const columns: ColumnDef<ProductRow, unknown>[] = [
  {
    accessorKey: "name",
    header: "Produto",
  },
  {
    accessorKey: "sku",
    header: "SKU",
  },
  {
    accessorKey: "quantity",
    header: "Qtd.",
    meta: { align: "right" },
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => (
      <Badge variant={row.original.status === "active" ? "success" : "warning"} dot>
        {row.original.status === "active" ? "Ativo" : "Baixo"}
      </Badge>
    ),
  },
];

const sampleData: ProductRow[] = [
  { id: "1", name: "Notebook Pro", sku: "NB-001", quantity: 12, status: "active" },
  { id: "2", name: "Mouse Wireless", sku: "MS-014", quantity: 3, status: "low_stock" },
  { id: "3", name: "Teclado Mecânico", sku: "TC-220", quantity: 28, status: "active" },
];

const meta = {
  title: "UI/DataTable",
  component: ProductDataTable,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
  },
} satisfies Meta<typeof ProductDataTable>;

export default meta;

type Story = StoryObj<typeof meta>;

export const WithData: Story = {
  args: {
    data: sampleData,
    columns,
    getRowId: (row) => row.id,
  },
};

export const Loading: Story = {
  args: {
    data: [],
    columns,
    isLoading: true,
    skeletonRowCount: 4,
  },
};

export const Empty: Story = {
  args: {
    data: [],
    columns,
    emptyState: {
      title: "Nenhum produto encontrado",
      description: "Cadastre itens para visualizar a listagem.",
    },
  },
};

export const Error: Story = {
  args: {
    data: [],
    columns,
    isError: true,
    errorState: {
      title: "Erro ao carregar produtos",
      message: "Não foi possível obter os dados da API.",
      onRetry: fn(),
    },
  },
};
