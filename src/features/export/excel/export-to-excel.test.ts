import { strFromU8, unzipSync } from "fflate";
import { beforeEach, describe, expect, it, vi } from "vitest";

import {
  buildSheetData,
  exportToExcel,
  toSheetName,
} from "@/features/export/excel/export-to-excel";
import { downloadBlob } from "@/features/export/utils/download-file";
import type { ExportSheet } from "@/features/export/utils/types";

vi.mock("@/features/export/utils/download-file", () => ({
  downloadBlob: vi.fn(),
}));

const SHEET: ExportSheet = {
  title: "Produtos",
  filename: "produtos-20261215-1000",
  columns: [
    { key: "name", header: "Nome" },
    { key: "stock", header: "Estoque" },
    { key: "note", header: "Observação" },
  ],
  rows: [
    { name: "Notebook X", stock: 12, note: null },
    { name: '=HYPERLINK("http://exemplo")', stock: 0, note: "texto" },
  ],
};

async function readXlsx(blob: Blob): Promise<Record<string, string>> {
  // O Blob do jsdom não implementa stream(); FileReader funciona.
  const arrayBuffer = await new Promise<ArrayBuffer>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as ArrayBuffer);
    reader.onerror = () => reject(reader.error);
    reader.readAsArrayBuffer(blob);
  });
  const buffer = new Uint8Array(arrayBuffer);
  const files = unzipSync(buffer);
  return Object.fromEntries(Object.entries(files).map(([name, data]) => [name, strFromU8(data)]));
}

describe("exportação Excel", () => {
  beforeEach(() => {
    vi.mocked(downloadBlob).mockReset();
  });

  it("monta cabeçalho e linhas como texto", () => {
    const data = buildSheetData(SHEET);

    expect(data[0]).toEqual([
      { value: "Nome", type: String },
      { value: "Estoque", type: String },
      { value: "Observação", type: String },
    ]);
    expect(data[1]).toEqual([
      { value: "Notebook X", type: String },
      { value: "12", type: String },
      { value: "", type: String },
    ]);
  });

  it.each([
    ["Produtos", "Produtos"],
    ["Relatório: estoque/2026 [Q4]", "Relatório  estoque 2026  Q4"],
    ["Movimentações de estoque do período completo", "Movimentações de estoque do per"],
    ["???", "Dados"],
    ["", "Dados"],
  ])("gera nome de aba válido para %j", (title, expected) => {
    expect(toSheetName(title)).toBe(expected);
  });

  it("gera um .xlsx válido com os dados e sem fórmulas", async () => {
    await exportToExcel(SHEET);

    expect(downloadBlob).toHaveBeenCalledTimes(1);
    const [blob, filename] = vi.mocked(downloadBlob).mock.calls[0]!;
    expect(filename).toBe("produtos-20261215-1000.xlsx");

    const files = await readXlsx(blob);
    expect(files["xl/workbook.xml"]).toContain('name="Produtos"');

    const content = Object.values(files).join("\n");
    expect(content).toContain("Notebook X");
    expect(content).toContain("Observação");
    // O texto que parece fórmula é gravado como texto, nunca como <f> (fórmula).
    expect(files["xl/worksheets/sheet1.xml"]).not.toContain("<f>");
  });
});
