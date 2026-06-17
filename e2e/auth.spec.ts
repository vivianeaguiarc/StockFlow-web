import { expect, test } from "./fixtures";
import { loginViaDemo, logout } from "./helpers/auth";
import { localePath, localePathPattern } from "./helpers/paths";

test.describe("Auth", () => {
  test("acessa /login e exibe formulário", async ({ page }) => {
    await page.goto(localePath("/login"));

    await expect(page).toHaveURL(localePathPattern("/login"));
    await expect(page.getByRole("heading", { name: "Entrar no StockFlow" })).toBeVisible();
    await expect(page.getByLabel("E-mail")).toBeVisible();
    await expect(page.getByLabel("Senha")).toBeVisible();
    await expect(page.getByRole("button", { name: "Entrar", exact: true })).toBeVisible();
  });

  test("entra em modo demo e redireciona para /dashboard", async ({ page }) => {
    await loginViaDemo(page);

    await expect(page).toHaveURL(localePathPattern("/dashboard"));
    await expect(page.getByText("Demo Mode")).toBeVisible();
  });

  test("faz logout e retorna para /login", async ({ page }) => {
    await loginViaDemo(page);
    await logout(page);
  });
});
