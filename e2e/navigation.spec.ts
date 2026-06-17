import { expect, test } from "./fixtures";
import { loginViaDemo } from "./helpers/auth";
import { expectPageHeading, navigateViaSidebar } from "./helpers/navigation";
import { localePathPattern } from "./helpers/paths";

test.describe("Navigation", () => {
  test.beforeEach(async ({ page }) => {
    await loginViaDemo(page);
  });

  test("navega entre as páginas principais da aplicação", async ({ page }) => {
    const routes: { link: string; heading: string | RegExp; path: string }[] = [
      { link: "Dashboard", heading: /Viviane Aguiar|usuário/i, path: "/dashboard" },
      { link: "Produtos", heading: "Produtos", path: "/products" },
      { link: "Categorias", heading: "Categorias", path: "/categories" },
      { link: "Estoque", heading: "Movimentação de estoque", path: "/inventory" },
      { link: "Auditoria", heading: "Auditoria", path: "/audit" },
      { link: "Notificações", heading: "Central de Notificações", path: "/notifications" },
      { link: "Configurações", heading: "Configurações", path: "/configuracoes" },
    ];

    for (const route of routes) {
      await navigateViaSidebar(page, route.link);
      await expect(page).toHaveURL(localePathPattern(route.path));
      await expectPageHeading(page, route.heading);
    }
  });

  test("marca o link ativo na sidebar", async ({ page }) => {
    await navigateViaSidebar(page, "Produtos");

    const productsLink = page
      .getByRole("navigation", { name: "Navegação principal" })
      .getByRole("link", { name: "Produtos", exact: true });

    await expect(productsLink).toHaveAttribute("aria-current", "page");
  });
});
