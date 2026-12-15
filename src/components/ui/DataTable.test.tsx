import type { ColumnDef } from "@tanstack/react-table";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { DataTable, type DataTableSorting } from "@/components/ui/DataTable";
import { DataTableColumnHeader } from "@/components/ui/DataTableColumnHeader";

type Row = { id: string; name: string; category: string };

const ROWS: Row[] = [
  { id: "1", name: "Banana", category: "Frutas" },
  { id: "2", name: "Abacaxi", category: "Frutas" },
];

const COLUMNS: ColumnDef<Row, unknown>[] = [
  {
    accessorKey: "name",
    header: ({ column }) => <DataTableColumnHeader column={column} title="Nome" />,
  },
  {
    accessorKey: "category",
    header: ({ column }) => <DataTableColumnHeader column={column} title="Categoria" />,
  },
];

function cellTexts() {
  return screen
    .getAllByRole("row")
    .slice(1)
    .map((row) => row.textContent);
}

describe("DataTable", () => {
  it("sem ordenação do servidor, nenhuma coluna é clicável e a ordem é a recebida", () => {
    render(<DataTable data={ROWS} columns={COLUMNS} />);

    expect(screen.queryByRole("button", { name: /nome/i })).not.toBeInTheDocument();
    expect(cellTexts()).toEqual(["BananaFrutas", "AbacaxiFrutas"]);
  });

  it("só as colunas que a API ordena ficam clicáveis", () => {
    const sorting: DataTableSorting = {
      state: [{ id: "name", desc: false }],
      onChange: vi.fn(),
      sortableColumnIds: ["name"],
    };
    render(<DataTable data={ROWS} columns={COLUMNS} sorting={sorting} />);

    expect(screen.getByRole("button", { name: /nome/i })).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /categoria/i })).not.toBeInTheDocument();
  });

  it("o clique pede a nova ordem ao servidor sem reordenar a página localmente", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(
      <DataTable
        data={ROWS}
        columns={COLUMNS}
        sorting={{ state: [{ id: "name", desc: false }], onChange, sortableColumnIds: ["name"] }}
      />,
    );

    await user.click(screen.getByRole("button", { name: /nome/i }));

    expect(onChange).toHaveBeenCalledWith([{ id: "name", desc: true }]);
    expect(cellTexts()).toEqual(["BananaFrutas", "AbacaxiFrutas"]);
  });
});
