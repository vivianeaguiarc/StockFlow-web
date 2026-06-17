"use client";

import { useTranslations } from "next-intl";

import { mainNavigation } from "@/constants/navigation";
import { NAVIGATION_PERMISSIONS } from "@/features/auth/constants/permissions";
import { usePermissions } from "@/features/auth/hooks/use-permissions";

import { NavigationIconSvg } from "./NavigationIcon";
import { NavItem } from "./NavItem";

export interface SidebarNavProps {
  onNavigate?: () => void;
}

export function SidebarNav({ onNavigate }: SidebarNavProps) {
  const { hasPermission } = usePermissions();
  const t = useTranslations();

  const visibleItems = mainNavigation.filter((item) => {
    const required = NAVIGATION_PERMISSIONS[item.href];
    if (!required) return true;
    return hasPermission(required);
  });

  return (
    <nav className="flex flex-1 flex-col gap-6 px-3 py-4" aria-label={t("nav.mainMenu")}>
      <div className="flex flex-col gap-1">
        <p className="px-3 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
          {t("nav.mainMenu")}
        </p>
        <div className="mt-1 flex flex-col gap-0.5">
          {visibleItems.map((item) => (
            <NavItem
              key={item.href}
              href={item.href}
              label={t(item.labelKey)}
              icon={<NavigationIconSvg name={item.icon} />}
              onNavigate={onNavigate}
            />
          ))}
        </div>
      </div>
    </nav>
  );
}
