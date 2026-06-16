import { expect, test } from "./fixtures";
import { loginViaDemo } from "./helpers/auth";
import { navigateViaSidebar } from "./helpers/navigation";

test.describe("Categories", () => {
  test.beforeEach(async ({ page }) => {
    await loginViaDemo(page);
    await navigateViaSidebar(page, "Categorias");
    await expect(page.getByRole("heading", { level: 1, name: "Categorias" })).toBeVisible();
  });

  test("visualiza tabela de categorias no modo demo", async ({ page }) => {
    await expect(page.getByRole("heading", { name: "Listagem de categorias" })).toBeVisible();
    await expect(page.getByRole("table")).toBeVisible();
    await expect(page.getByRole("row").nth(1)).toBeVisible();
  });

  test("abre modal de nova categoria e valida campos obrigatórios", async ({ page }) => {
    await page.getByRole("button", { name: "Nova categoria" }).click();

    const dialog = page.getByRole("dialog");
    await expect(dialog.getByRole("heading", { name: "Nova categoria" })).toBeVisible();

    await dialog.getByRole("button", { name: "Criar categoria" }).click();

    await expect(dialog.getByText("Nome é obrigatório")).toBeVisible();
  });
});
