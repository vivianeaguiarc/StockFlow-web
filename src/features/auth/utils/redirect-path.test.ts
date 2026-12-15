import { describe, expect, it } from "vitest";

import { resolvePostLoginPath } from "@/features/auth/utils/redirect-path";

describe("resolvePostLoginPath", () => {
  it.each([
    ["/products?status=low_stock", "/products?status=low_stock"],
    // Links antigos e o 401 anterior mandavam o caminho com idioma (achado A4).
    ["/pt-BR/products?status=low_stock", "/products?status=low_stock"],
    ["/en-US/inventory", "/inventory"],
    ["/pt-BR", "/"],
  ])("%s → %s", (redirect, expected) => {
    expect(resolvePostLoginPath(redirect)).toBe(expected);
  });

  it.each([
    null,
    "",
    "products",
    "https://exemplo.com",
    "//exemplo.com",
    "/\\exemplo.com",
    "/\t/exemplo.com",
    "/login",
    "/pt-BR/login?redirect=/products",
  ])("usa o dashboard para %j", (redirect) => {
    expect(resolvePostLoginPath(redirect)).toBe("/dashboard");
  });
});
