import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { StockAlertCard } from "@/features/dashboard/components/StockAlertCard";
import type { StockAlert } from "@/features/dashboard/types/dashboard";

function alerts(count: number): StockAlert[] {
  return Array.from({ length: count }, (_, index) => ({
    id: `p${index}`,
    productName: `Produto ${index}`,
    sku: `SKU-${index}`,
    currentStock: 1,
    minimumStock: 5,
    severity: "warning",
  }));
}

describe("StockAlertCard", () => {
  it("mostra só os primeiros alertas e leva à listagem com o total", () => {
    render(<StockAlertCard alerts={alerts(20)} />);

    expect(screen.getAllByRole("listitem")).toHaveLength(8);
    expect(screen.getByText("20")).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Ver todos os 20 produtos com estoque baixo" }),
    ).toHaveAttribute("href", expect.stringContaining("/products?status=low_stock"));
  });

  it("não mostra o link quando todos os alertas cabem no card", () => {
    render(<StockAlertCard alerts={alerts(3)} />);

    expect(screen.getAllByRole("listitem")).toHaveLength(3);
    expect(screen.queryByRole("link")).not.toBeInTheDocument();
  });
});
