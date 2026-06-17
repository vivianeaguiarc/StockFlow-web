import { expect, type Page } from "@playwright/test";

import { localePath, localePathPattern } from "./paths";

export async function loginViaDemo(page: Page): Promise<void> {
  await page.goto(localePath("/login"));
  await expect(page.getByRole("heading", { name: "Entrar no StockFlow" })).toBeVisible();

  const demoButton = page.getByRole("button", { name: "Entrar em modo demo" });
  await expect(demoButton).toBeVisible();
  await demoButton.click();

  await expect(page).toHaveURL(localePathPattern("/dashboard"));
  await expect(page.getByText("Demo Mode")).toBeVisible();
}

export async function logout(page: Page): Promise<void> {
  await page.getByRole("button", { name: "Sair" }).click();
  await expect(page).toHaveURL(localePathPattern("/login"));
  await expect(page.getByRole("heading", { name: "Entrar no StockFlow" })).toBeVisible();
}
