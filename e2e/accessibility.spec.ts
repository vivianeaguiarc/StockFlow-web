import { expect, test } from "./fixtures";
import { localePath } from "./helpers/paths";

test.describe("Accessibility — área autenticada", () => {
  test.beforeEach(async ({ page }) => {
    const { loginViaDemo } = await import("./helpers/auth");
    await loginViaDemo(page);
  });

  test("exibe títulos principais e navegação acessível", async ({ page }) => {
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();

    const mainNav = page.getByRole("navigation", { name: "Navegação principal" });
    await expect(mainNav).toBeVisible();

    for (const label of [
      "Dashboard",
      "Produtos",
      "Categorias",
      "Estoque",
      "Auditoria",
      "Configurações",
    ]) {
      await expect(mainNav.getByRole("link", { name: label, exact: true })).toBeVisible();
    }
  });

  test("botões de ação possuem nomes acessíveis", async ({ page }) => {
    await page
      .getByRole("navigation", { name: "Navegação principal" })
      .getByRole("link", {
        name: "Produtos",
        exact: true,
      })
      .click();

    await expect(page.getByRole("button", { name: "Novo produto" })).toBeVisible();
    await expect(page.getByRole("button", { name: "Sair" })).toBeVisible();
  });
});

test.describe("Accessibility — páginas públicas", () => {
  test("página de login possui landmarks e labels de formulário", async ({ page }) => {
    await page.goto(localePath("/login"));

    await expect(page.getByRole("heading", { name: "Entrar no StockFlow" })).toBeVisible();
    await expect(page.getByLabel("E-mail")).toBeVisible();
    await expect(page.getByLabel("Senha")).toBeVisible();
    await expect(page.getByRole("button", { name: "Entrar", exact: true })).toBeEnabled();
  });
});
