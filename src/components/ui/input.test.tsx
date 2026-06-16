import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import { Input } from "@/components/ui/input";
import { renderWithProviders, screen } from "@/test/test-utils";

describe("Input", () => {
  it("permite digitar texto", async () => {
    const user = userEvent.setup();

    renderWithProviders(<Input aria-label="Nome" />);

    const input = screen.getByRole("textbox", { name: "Nome" });
    await user.type(input, "Notebook");

    expect(input).toHaveValue("Notebook");
  });

  it("expõe aria-invalid quando hasError", () => {
    renderWithProviders(<Input aria-label="E-mail" hasError />);

    expect(screen.getByRole("textbox", { name: "E-mail" })).toHaveAttribute("aria-invalid", "true");
  });

  it("fica desabilitado quando disabled", () => {
    renderWithProviders(<Input aria-label="Campo" disabled />);

    expect(screen.getByRole("textbox", { name: "Campo" })).toBeDisabled();
  });
});
