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
  labelKey: `nav.${string}`;
  href: string;
  icon: NavigationIcon;
};

export const mainNavigation: NavigationItem[] = [
  { labelKey: "nav.dashboard", href: "/dashboard", icon: "dashboard" },
  { labelKey: "nav.products", href: "/products", icon: "products" },
  { labelKey: "nav.categories", href: "/categories", icon: "categories" },
  { labelKey: "nav.inventory", href: "/inventory", icon: "inventory" },
  { labelKey: "nav.reports", href: "/relatorios", icon: "reports" },
  { labelKey: "nav.audit", href: "/audit", icon: "audit" },
  { labelKey: "nav.notifications", href: "/notifications", icon: "notifications" },
  { labelKey: "nav.settings", href: "/configuracoes", icon: "settings" },
];
