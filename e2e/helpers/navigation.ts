import { expect, type Page } from "@playwright/test";

export async function navigateViaSidebar(page: Page, label: string): Promise<void> {
  const nav = page.getByRole("navigation", { name: "Navegação principal" });
  await nav.getByRole("link", { name: label, exact: true }).click();
}

export async function expectPageHeading(page: Page, name: string | RegExp): Promise<void> {
  await expect(page.getByRole("heading", { level: 1, name })).toBeVisible();
}
