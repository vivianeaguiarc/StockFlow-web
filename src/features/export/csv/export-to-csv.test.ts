import { describe, expect, it } from "vitest";

import { buildCsv, escapeCsvField, neutralizeFormula } from "@/features/export/csv/export-to-csv";

describe("neutralizeFormula (CSV injection, achado S5)", () => {
  it.each([
    ['=HYPERLINK("https://exemplo.com","clique")', '\'=HYPERLINK("https://exemplo.com","clique")'],
    ["+cmd|' /C calc'!A0", "'+cmd|' /C calc'!A0"],
    ["-2+3", "'-2+3"],
    ["@SUM(1,1)", "'@SUM(1,1)"],
    ["\t=1+1", "'\t=1+1"],
    ["\r=1+1", "'\r=1+1"],
    ["   =1+1", "'   =1+1"],
  ])("neutraliza %j", (value, expected) => {
    expect(neutralizeFormula(value)).toBe(expected);
  });

  it.each(["-5", "+20", "+1.000", "12,5", "Notebook Pro", "", "a=b", "e-mail"])(
    "mantém %j",
    (value) => {
      expect(neutralizeFormula(value)).toBe(value);
    },
  );
});

describe("escapeCsvField", () => {
  it("neutraliza antes de aplicar as aspas", () => {
    expect(escapeCsvField('=1+1,"x"')).toBe('"\'=1+1,""x"""');
  });

  it("protege o separador ponto e vírgula usado pelo Excel em português", () => {
    expect(escapeCsvField("a;b")).toBe('"a;b"');
  });
});

describe("buildCsv", () => {
  it("monta cabeçalho e linhas com os valores protegidos", () => {
    const csv = buildCsv({
      title: "Produtos",
      filename: "produtos",
      columns: [
        { key: "name", header: "Nome" },
        { key: "quantity", header: "Quantidade" },
      ],
      rows: [
        { name: '=HYPERLINK("https://exemplo.com")', quantity: "-5" },
        { name: "Mouse", quantity: 10 },
      ],
    });

    expect(csv.split("\r\n")).toEqual([
      "Nome,Quantidade",
      '"\'=HYPERLINK(""https://exemplo.com"")",-5',
      "Mouse,10",
    ]);
  });
});
