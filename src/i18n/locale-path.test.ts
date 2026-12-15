import { describe, expect, it } from "vitest";

import { resolveLocaleFromPathname, stripLocalePrefix } from "@/i18n/locale-path";

describe("locale-path", () => {
  it.each([
    ["/pt-BR/products", "/products"],
    ["/en-US", "/"],
    ["/products", "/products"],
    ["/fr-FR/products", "/fr-FR/products"],
    ["/pt-BRx/products", "/pt-BRx/products"],
  ])("stripLocalePrefix(%s) → %s", (pathname, expected) => {
    expect(stripLocalePrefix(pathname)).toBe(expected);
  });

  it("resolve o idioma do caminho ou usa o padrão", () => {
    expect(resolveLocaleFromPathname("/en-US/products")).toBe("en-US");
    expect(resolveLocaleFromPathname("/fr-FR/products")).toBe("pt-BR");
  });
});
