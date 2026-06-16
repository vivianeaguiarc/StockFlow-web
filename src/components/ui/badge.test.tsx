import { describe, expect, it } from "vitest";

import { Badge } from "@/components/ui/badge";
import { renderWithProviders, screen } from "@/test/test-utils";

describe("Badge", () => {
  it("renderiza o rótulo informado", () => {
    renderWithProviders(<Badge>Ativo</Badge>);

    expect(screen.getByText("Ativo")).toBeInTheDocument();
  });

  it("renderiza indicador visual quando dot=true", () => {
    renderWithProviders(
      <Badge dot variant="success">
        Ativo
      </Badge>,
    );

    expect(screen.getByText("Ativo")).toBeInTheDocument();
    expect(document.querySelector('[aria-hidden="true"].rounded-full')).toBeTruthy();
  });
});
