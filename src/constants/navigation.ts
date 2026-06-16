export type NavigationIcon =
  | "dashboard"
  | "products"
  | "categories"
  | "inventory"
  | "reports"
  | "settings";

export type NavigationItem = {
  label: string;
  href: string;
  icon: NavigationIcon;
};

export const mainNavigation: NavigationItem[] = [
  { label: "Dashboard", href: "/dashboard", icon: "dashboard" },
  { label: "Produtos", href: "/produtos", icon: "products" },
  { label: "Categorias", href: "/categorias", icon: "categories" },
  { label: "Estoque", href: "/estoque", icon: "inventory" },
  { label: "Relatórios", href: "/relatorios", icon: "reports" },
  { label: "Configurações", href: "/configuracoes", icon: "settings" },
];
