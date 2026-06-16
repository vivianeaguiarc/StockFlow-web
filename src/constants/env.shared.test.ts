import { describe, expect, it } from "vitest";

import { parseDemoAuthFlag } from "@/constants/env.shared";

describe("parseDemoAuthFlag", () => {
  it("retorna true para true, TRUE e 1", () => {
    expect(parseDemoAuthFlag("true")).toBe(true);
    expect(parseDemoAuthFlag("TRUE")).toBe(true);
    expect(parseDemoAuthFlag(" true ")).toBe(true);
    expect(parseDemoAuthFlag("1")).toBe(true);
  });

  it("retorna false para valores inválidos ou vazios", () => {
    expect(parseDemoAuthFlag(undefined)).toBe(false);
    expect(parseDemoAuthFlag("")).toBe(false);
    expect(parseDemoAuthFlag("false")).toBe(false);
    expect(parseDemoAuthFlag('"true"')).toBe(false);
  });
});
