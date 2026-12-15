import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { ProductForm } from "@/features/products/components/ProductForm";
import { renderWithProviders, screen, waitFor } from "@/test/test-utils";

vi.mock("@/features/categories/hooks/use-categories", () => ({
  useCategories: () => ({
    data: {
      data: [{ id: "cat-1", name: "Eletrônicos", status: "active" }],
    },
    isLoading: false,
    isError: false,
    error: null,
  }),
}));

describe("ProductForm", () => {
  it("renderiza campos principais do produto", () => {
    renderWithProviders(<ProductForm formId="product-form" onSubmit={vi.fn()} />);

    expect(screen.getByLabelText(/nome/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/sku/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/categoria/i)).toBeInTheDocument();
  });

  it("exibe erros de validação ao enviar formulário vazio", async () => {
    const user = userEvent.setup();

    renderWithProviders(
      <>
        <ProductForm formId="product-form" onSubmit={vi.fn()} />
        <button type="submit" form="product-form">
          Enviar
        </button>
      </>,
    );

    await user.click(screen.getByRole("button", { name: "Enviar" }));

    expect(await screen.findByText("Nome é obrigatório")).toBeInTheDocument();
    expect(screen.getByText("SKU é obrigatório")).toBeInTheDocument();
  });

  it("chama onSubmit com valores válidos", async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn();

    renderWithProviders(
      <>
        <ProductForm formId="product-form" onSubmit={onSubmit} />
        <button type="submit" form="product-form">
          Enviar
        </button>
      </>,
    );

    await user.type(screen.getByLabelText(/nome/i), "Notebook Pro");
    await user.type(screen.getByLabelText(/sku/i), "NB-001");
    await user.selectOptions(screen.getByLabelText(/categoria/i), "cat-1");
    await user.type(screen.getByLabelText(/preço/i), "10");
    await user.click(screen.getByRole("button", { name: "Enviar" }));

    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalledWith(
        expect.objectContaining({
          name: "Notebook Pro",
          sku: "NB-001",
          categoryId: "cat-1",
        }),
        expect.anything(),
      );
    });
  });

  it("recusa preço zero, como o backend", async () => {
    const user = userEvent.setup();

    renderWithProviders(
      <>
        <ProductForm formId="product-form" onSubmit={vi.fn()} />
        <button type="submit" form="product-form">
          Enviar
        </button>
      </>,
    );

    await user.click(screen.getByRole("button", { name: "Enviar" }));

    expect(await screen.findByText("Preço deve ser maior que zero")).toBeInTheDocument();
  });

  it("oferece só os status que o backend persiste", () => {
    renderWithProviders(<ProductForm formId="product-form" onSubmit={vi.fn()} />);

    const options = Array.from((screen.getByLabelText(/status/i) as HTMLSelectElement).options).map(
      (option) => option.value,
    );

    expect(options).toEqual(["active", "inactive"]);
  });

  it("bloqueia a quantidade na edição", () => {
    renderWithProviders(<ProductForm formId="product-form" mode="edit" onSubmit={vi.fn()} />);

    expect(screen.getByLabelText(/quantidade/i)).toBeDisabled();
    expect(screen.getByText(/registre uma movimentação/i)).toBeInTheDocument();
  });

  it("libera a quantidade na criação", () => {
    renderWithProviders(<ProductForm formId="product-form" onSubmit={vi.fn()} />);

    expect(screen.getByLabelText(/quantidade/i)).toBeEnabled();
  });
});
