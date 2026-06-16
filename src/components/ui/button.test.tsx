import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { Button } from "@/components/ui/button";
import { renderWithProviders, screen } from "@/test/test-utils";

describe("Button", () => {
  it("renderiza o texto e responde ao clique", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();

    renderWithProviders(<Button onClick={onClick}>Salvar</Button>);

    await user.click(screen.getByRole("button", { name: "Salvar" }));

    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("fica desabilitado quando isLoading", () => {
    renderWithProviders(<Button isLoading>Salvando</Button>);

    expect(screen.getByRole("button", { name: "Salvando" })).toBeDisabled();
    expect(screen.getByRole("button")).toHaveAttribute("aria-busy", "true");
  });

  it("aplica variante destructive", () => {
    renderWithProviders(<Button variant="destructive">Excluir</Button>);

    expect(screen.getByRole("button", { name: "Excluir" })).toHaveClass("bg-destructive");
  });
});
