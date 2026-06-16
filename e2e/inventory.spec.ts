import { expect, test } from "./fixtures";
import { loginViaDemo } from "./helpers/auth";
import { navigateViaSidebar } from "./helpers/navigation";

test.describe("Inventory", () => {
  test.beforeEach(async ({ page }) => {
    await loginViaDemo(page);
    await navigateViaSidebar(page, "Estoque");
    await expect(
      page.getByRole("heading", { level: 1, name: "Movimentação de estoque" }),
    ).toBeVisible();
  });

  test("visualiza histórico de movimentações no modo demo", async ({ page }) => {
    await expect(page.getByRole("heading", { name: "Histórico de movimentações" })).toBeVisible();
    await expect(page.getByRole("table")).toBeVisible();
    await expect(page.getByRole("row").nth(1)).toBeVisible();
  });

  test("abre modal de nova movimentação", async ({ page }) => {
    await page.getByRole("button", { name: "Nova movimentação" }).click();

    const dialog = page.getByRole("dialog");
    await expect(dialog.getByRole("heading", { name: "Nova movimentação" })).toBeVisible();
    await expect(dialog.getByRole("button", { name: "Registrar movimentação" })).toBeVisible();
    await expect(dialog.getByRole("button", { name: "Cancelar" })).toBeVisible();
  });
});
