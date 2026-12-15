import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { showError, showSuccess } from "@/components/feedback/toast";
import { ExportMenu, runExport } from "@/features/export/components/ExportMenu";
import { exportToCsv } from "@/features/export/csv/export-to-csv";
import { exportToExcel } from "@/features/export/excel/export-to-excel";
import { exportToPdf } from "@/features/export/pdf/export-to-pdf";
import type { ExportSheet } from "@/features/export/utils/types";
import { recordNotificationEvent } from "@/features/notifications/utils/notification-events";
import { renderWithProviders, screen, waitFor } from "@/test/test-utils";

vi.mock("@/features/export/csv/export-to-csv", () => ({ exportToCsv: vi.fn() }));
vi.mock("@/features/export/excel/export-to-excel", () => ({ exportToExcel: vi.fn() }));
vi.mock("@/features/export/pdf/export-to-pdf", () => ({ exportToPdf: vi.fn() }));

vi.mock("@/components/feedback/toast", () => ({
  showError: vi.fn(),
  showSuccess: vi.fn(),
  showWarning: vi.fn(),
}));

vi.mock("@/features/notifications/utils/notification-events", () => ({
  recordNotificationEvent: vi.fn(),
}));

const SHEET: ExportSheet = {
  title: "Produtos",
  filename: "produtos",
  columns: [{ key: "name", header: "Nome" }],
  rows: [{ name: "Notebook X" }],
};

describe("runExport", () => {
  it.each([
    ["csv", exportToCsv],
    ["xlsx", exportToExcel],
    ["pdf", exportToPdf],
  ] as const)("carrega e executa o exportador de %s", async (format, exporter) => {
    await runExport(format, SHEET, { isDarkMode: false });

    expect(exporter).toHaveBeenCalledTimes(1);
    expect(vi.mocked(exporter).mock.calls[0]?.[0]).toBe(SHEET);
  });
});

describe("ExportMenu", () => {
  beforeEach(() => {
    vi.mocked(exportToExcel).mockReset();
  });

  it("exporta Excel e registra a notificação", async () => {
    const user = userEvent.setup();
    vi.mocked(exportToExcel).mockResolvedValue(undefined);
    renderWithProviders(<ExportMenu sheet={SHEET} />);

    await user.click(screen.getByRole("button", { name: "Exportar" }));
    await user.click(screen.getByRole("menuitem", { name: "Exportar Excel" }));

    await waitFor(() =>
      expect(showSuccess).toHaveBeenCalledWith("Arquivo Excel gerado com sucesso."),
    );
    expect(exportToExcel).toHaveBeenCalledWith(SHEET);
    expect(recordNotificationEvent).toHaveBeenCalledTimes(1);
  });

  it("mostra erro e libera o botão quando a exportação falha", async () => {
    const user = userEvent.setup();
    vi.mocked(exportToExcel).mockRejectedValue(new Error("falha"));
    renderWithProviders(<ExportMenu sheet={SHEET} />);

    await user.click(screen.getByRole("button", { name: "Exportar" }));
    await user.click(screen.getByRole("menuitem", { name: "Exportar Excel" }));

    await waitFor(() =>
      expect(showError).toHaveBeenCalledWith(
        "Não foi possível exportar os dados. Tente novamente.",
      ),
    );
    expect(screen.getByRole("button", { name: "Exportar" })).toBeEnabled();
    expect(recordNotificationEvent).not.toHaveBeenCalled();
  });
});
