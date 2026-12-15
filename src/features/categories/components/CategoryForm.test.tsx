import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { CategoryForm } from "@/features/categories/components/CategoryForm";
import { renderWithProviders, screen, waitFor } from "@/test/test-utils";

describe("CategoryForm", () => {
  it("renderiza campos principais da categoria", () => {
    renderWithProviders(<CategoryForm formId="category-form" onSubmit={vi.fn()} />);

    expect(screen.getByLabelText(/nome/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/descrição/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/status/i)).toBeInTheDocument();
  });

  it("oculta o status quando showStatus é falso (criação: toda categoria nasce ativa)", () => {
    renderWithProviders(
      <CategoryForm formId="category-form" showStatus={false} onSubmit={vi.fn()} />,
    );

    expect(screen.getByLabelText(/nome/i)).toBeInTheDocument();
    expect(screen.queryByLabelText(/status/i)).not.toBeInTheDocument();
  });

  it("exibe erro quando nome está vazio", async () => {
    const user = userEvent.setup();

    renderWithProviders(
      <>
        <CategoryForm formId="category-form" onSubmit={vi.fn()} />
        <button type="submit" form="category-form">
          Enviar
        </button>
      </>,
    );

    await user.click(screen.getByRole("button", { name: "Enviar" }));

    expect(await screen.findByText("Nome é obrigatório")).toBeInTheDocument();
  });

  it("chama onSubmit com valores válidos", async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn();

    renderWithProviders(
      <>
        <CategoryForm formId="category-form" onSubmit={onSubmit} />
        <button type="submit" form="category-form">
          Enviar
        </button>
      </>,
    );

    await user.type(screen.getByLabelText(/nome/i), "Eletrônicos");
    await user.click(screen.getByRole("button", { name: "Enviar" }));

    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalledWith(
        expect.objectContaining({
          name: "Eletrônicos",
          status: "active",
        }),
        expect.anything(),
      );
    });
  });
});
