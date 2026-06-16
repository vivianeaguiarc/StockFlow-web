import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { CategoryTable } from "@/features/categories/components/CategoryTable";
import type { Category } from "@/features/categories/types/category";
import { renderWithProviders, screen } from "@/test/test-utils";

const mockCategory: Category = {
  id: "cat-1",
  name: "Eletrônicos",
  description: "Produtos eletrônicos",
  status: "active",
};

describe("CategoryTable", () => {
  it("renderiza categorias na tabela", () => {
    renderWithProviders(<CategoryTable categories={[mockCategory]} />);

    expect(screen.getByText("Eletrônicos")).toBeInTheDocument();
    expect(screen.getByText("Produtos eletrônicos")).toBeInTheDocument();
  });

  it("exibe empty state quando não há categorias", () => {
    renderWithProviders(<CategoryTable categories={[]} />);

    expect(screen.getByText("Nenhuma categoria cadastrada")).toBeInTheDocument();
  });

  it("dispara onDelete ao clicar em Excluir", async () => {
    const user = userEvent.setup();
    const onDelete = vi.fn();

    renderWithProviders(<CategoryTable categories={[mockCategory]} onDelete={onDelete} />);

    await user.click(screen.getByRole("button", { name: /excluir eletrônicos/i }));

    expect(onDelete).toHaveBeenCalledWith(mockCategory);
  });
});
