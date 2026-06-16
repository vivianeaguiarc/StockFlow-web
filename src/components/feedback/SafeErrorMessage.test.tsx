import { describe, expect, it } from "vitest";

import { SafeErrorMessage } from "@/components/feedback/SafeErrorMessage";
import { renderWithProviders, screen } from "@/test/test-utils";

describe("SafeErrorMessage", () => {
  it("não renderiza nada sem erro", () => {
    const { container } = renderWithProviders(<SafeErrorMessage error={null} />);

    expect(container).toBeEmptyDOMElement();
  });

  it("exibe mensagem sanitizada da API", () => {
    renderWithProviders(
      <SafeErrorMessage
        error={{ message: "Não foi possível concluir a ação." }}
        title="Erro ao salvar"
      />,
    );

    expect(screen.getByRole("alert")).toBeInTheDocument();
    expect(screen.getByText("Erro ao salvar")).toBeInTheDocument();
    expect(screen.getByText("Não foi possível concluir a ação.")).toBeInTheDocument();
  });

  it("usa resolveMessage quando informado", () => {
    renderWithProviders(
      <SafeErrorMessage
        error={{ message: "raw" }}
        resolveMessage={() => "Mensagem amigável"}
        compact
      />,
    );

    expect(screen.getByRole("alert")).toHaveTextContent("Mensagem amigável");
  });
});
