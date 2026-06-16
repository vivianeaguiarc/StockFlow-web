import { mainNavigation } from "@/constants/navigation";
import { cn } from "@/utils/cn";

import { NavigationIconSvg } from "./NavigationIcon";
import { NavItem } from "./NavItem";
import { StockFlowLogo } from "./StockFlowLogo";
import { UserMenu } from "./UserMenu";

export interface SidebarProps {
  className?: string;
  onNavigate?: () => void;
}

export function SidebarNav({ onNavigate }: Pick<SidebarProps, "onNavigate">) {
  return (
    <nav className="flex flex-1 flex-col gap-6 px-3 py-4" aria-label="Navegação principal">
      <div className="flex flex-col gap-1">
        <p className="px-3 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
          Menu principal
        </p>
        <div className="mt-1 flex flex-col gap-0.5">
          {mainNavigation.map((item) => (
            <NavItem
              key={item.href}
              href={item.href}
              label={item.label}
              icon={<NavigationIconSvg name={item.icon} />}
              onNavigate={onNavigate}
            />
          ))}
        </div>
      </div>
    </nav>
  );
}

export function Sidebar({ className, onNavigate }: SidebarProps) {
  return (
    <aside
      className={cn(
        "sticky top-0 flex h-screen w-[17.5rem] shrink-0 flex-col border-r border-border bg-sidebar shadow-sm",
        className,
      )}
      aria-label="Barra lateral"
    >
      <div className="flex h-16 shrink-0 items-center border-b border-border px-5">
        <StockFlowLogo />
      </div>
      <SidebarNav onNavigate={onNavigate} />
      <div className="mt-auto w-full shrink-0">
        <UserMenu variant="sidebar" />
      </div>
    </aside>
  );
}
