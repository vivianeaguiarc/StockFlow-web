export type NavigationIcon =
  | "dashboard"
  | "products"
  | "categories"
  | "inventory"
  | "reports"
  | "audit"
  | "notifications"
  | "settings";

export type NavigationItem = {
  label: string;
  href: string;
  icon: NavigationIcon;
};

export const mainNavigation: NavigationItem[] = [
  { label: "Dashboard", href: "/dashboard", icon: "dashboard" },
  { label: "Produtos", href: "/products", icon: "products" },
  { label: "Categorias", href: "/categories", icon: "categories" },
  { label: "Estoque", href: "/inventory", icon: "inventory" },
  { label: "Relatórios", href: "/relatorios", icon: "reports" },
  { label: "Auditoria", href: "/audit", icon: "audit" },
  { label: "Notificações", href: "/notifications", icon: "notifications" },
  { label: "Configurações", href: "/configuracoes", icon: "settings" },
];
