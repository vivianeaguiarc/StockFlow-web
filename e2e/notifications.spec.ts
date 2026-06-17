import type { Page } from "@playwright/test";

import { expect, test } from "./fixtures";
import { loginViaDemo } from "./helpers/auth";
import { expectPageHeading, navigateViaSidebar } from "./helpers/navigation";
import { localePathPattern } from "./helpers/paths";

const NOTIFICATIONS_DEMO_STORAGE_KEY = "stockflow_notifications_demo";

async function resetDemoNotifications(page: Page): Promise<void> {
  await page.evaluate((storageKey) => {
    window.localStorage.removeItem(storageKey);
  }, NOTIFICATIONS_DEMO_STORAGE_KEY);
  await page.reload();
  await expect(page.getByText("Demo Mode")).toBeVisible();
}

test.describe("Notifications", () => {
  test.beforeEach(async ({ page }) => {
    await loginViaDemo(page);
    await resetDemoNotifications(page);
  });

  test("exibe badge de não lidas no sino", async ({ page }) => {
    const bell = page.getByRole("button", { name: /Notificações, 3 não lidas/i });
    await expect(bell).toBeVisible();
    await expect(bell.locator("span").filter({ hasText: "3" }).first()).toBeVisible();
  });

  test("abre drawer e lista notificações recentes", async ({ page }) => {
    await page.getByRole("button", { name: /Notificações/i }).click();

    const drawer = page.getByRole("dialog", { name: "Central de notificações" });
    await expect(drawer).toBeVisible();
    await expect(drawer.getByRole("heading", { name: "Notificações" })).toBeVisible();
    await expect(drawer.getByText("Produto criado")).toBeVisible();
    await expect(drawer.getByRole("link", { name: "Ver todas as notificações" })).toBeVisible();
  });

  test("marca todas como lidas pelo drawer", async ({ page }) => {
    await page.getByRole("button", { name: /Notificações/i }).click();

    const drawer = page.getByRole("dialog", { name: "Central de notificações" });
    await drawer.getByRole("button", { name: "Marcar todas" }).click();

    await expect(page.getByRole("button", { name: "Notificações", exact: true })).toBeVisible();
    await expect(page.getByRole("button", { name: /Notificações, \d+ não lidas/i })).toHaveCount(0);
  });

  test("navega para a página completa pela sidebar", async ({ page }) => {
    await navigateViaSidebar(page, "Notificações");
    await expect(page).toHaveURL(localePathPattern("/notifications"));
    await expectPageHeading(page, "Central de Notificações");
    await expect(page.getByText("20 notificações")).toBeVisible();
  });

  test("filtra notificações por busca na página", async ({ page }) => {
    await navigateViaSidebar(page, "Notificações");

    await page.getByRole("searchbox", { name: "Buscar notificações" }).fill("Movimentação");

    await expect(page.getByText("Movimentação registrada").first()).toBeVisible();
    await expect(page.getByText("Categoria atualizada")).toHaveCount(0);
  });

  test("registra notificação ao exportar dados", async ({ page }) => {
    await navigateViaSidebar(page, "Produtos");
    await page.getByRole("button", { name: "Exportar" }).click();
    await page.getByRole("menuitem", { name: "Exportar CSV" }).click();

    await page.getByRole("button", { name: /Notificações/i }).click();
    const drawer = page.getByRole("dialog", { name: "Central de notificações" });
    await expect(drawer.getByText(/Produtos — StockFlow exportado em CSV/i)).toBeVisible();
  });
});
