import { expect, test } from "./fixtures";
import { loginViaDemo } from "./helpers/auth";
import { navigateViaSidebar } from "./helpers/navigation";

test.describe("Products", () => {
  test.beforeEach(async ({ page }) => {
    await loginViaDemo(page);
    await navigateViaSidebar(page, "Produtos");
    await expect(page.getByRole("heading", { level: 1, name: "Produtos" })).toBeVisible();
  });

  test("visualiza tabela de produtos no modo demo", async ({ page }) => {
    await expect(page.getByRole("heading", { name: "Listagem de produtos" })).toBeVisible();
    await expect(page.getByRole("table")).toBeVisible();
    await expect(page.getByRole("row").nth(1)).toBeVisible();
  });

  test("abre modal de novo produto e valida campos obrigatórios", async ({ page }) => {
    await page.getByRole("button", { name: "Novo produto" }).click();

    const dialog = page.getByRole("dialog");
    await expect(dialog.getByRole("heading", { name: "Novo produto" })).toBeVisible();
    await expect(dialog.getByLabel(/Categoria/i)).toBeEnabled();

    await dialog.getByRole("button", { name: "Criar produto" }).click();

    await expect(dialog.getByText("Nome é obrigatório")).toBeVisible();
    await expect(dialog.getByText("SKU é obrigatório")).toBeVisible();
    await expect(dialog.locator("#create-product-form-categoryId-error")).toHaveText(
      "Selecione uma categoria",
    );
  });
});
