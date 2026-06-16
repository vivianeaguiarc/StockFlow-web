import { describe, expect, it } from "vitest";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { renderWithProviders, screen } from "@/test/test-utils";

describe("Card", () => {
  it("renderiza título, descrição e conteúdo", () => {
    renderWithProviders(
      <Card padding="md">
        <CardHeader>
          <CardTitle>Produtos</CardTitle>
          <CardDescription>Listagem do catálogo</CardDescription>
        </CardHeader>
        <CardContent>Conteúdo interno</CardContent>
      </Card>,
    );

    expect(screen.getByText("Produtos")).toBeInTheDocument();
    expect(screen.getByText("Listagem do catálogo")).toBeInTheDocument();
    expect(screen.getByText("Conteúdo interno")).toBeInTheDocument();
  });
});
