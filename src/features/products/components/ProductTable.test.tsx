import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { ProductTable } from "@/features/products/components/ProductTable";
import type { Product } from "@/features/products/types/product";
import { renderWithProviders, screen } from "@/test/test-utils";

const mockProduct: Product = {
  id: "prod-1",
  name: "Notebook Pro",
  sku: "NB-001",
  category: "Eletrônicos",
  quantity: 12,
  status: "active",
};

describe("ProductTable", () => {
  it("renderiza produtos na tabela", () => {
    renderWithProviders(<ProductTable products={[mockProduct]} />);

    expect(screen.getByText("Notebook Pro")).toBeInTheDocument();
    expect(screen.getByText("NB-001")).toBeInTheDocument();
  });

  it("exibe empty state quando não há produtos", () => {
    renderWithProviders(<ProductTable products={[]} />);

    expect(screen.getByText("Nenhum produto cadastrado")).toBeInTheDocument();
  });

  it("dispara onEdit ao clicar em Editar", async () => {
    const user = userEvent.setup();
    const onEdit = vi.fn();

    renderWithProviders(<ProductTable products={[mockProduct]} onEdit={onEdit} />);

    await user.click(screen.getByRole("button", { name: /editar notebook pro/i }));

    expect(onEdit).toHaveBeenCalledWith(mockProduct);
  });

  it("exibe erro com opção de retry", async () => {
    const user = userEvent.setup();
    const onRetry = vi.fn();

    renderWithProviders(
      <ProductTable
        products={[]}
        isError
        error={{ message: "Falha ao carregar produtos." }}
        onRetry={onRetry}
      />,
    );

    await user.click(screen.getByRole("button", { name: /tentar novamente/i }));

    expect(onRetry).toHaveBeenCalledTimes(1);
  });
});
