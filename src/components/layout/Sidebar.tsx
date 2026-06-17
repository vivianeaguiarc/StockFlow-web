import { cn } from "@/utils/cn";

import { SidebarNav } from "./SidebarNav";
import { StockFlowLogo } from "./StockFlowLogo";
import { UserMenu } from "./UserMenu";

export interface SidebarProps {
  className?: string;
  onNavigate?: () => void;
}

export function Sidebar({ className, onNavigate }: SidebarProps) {
  return (
    <aside
      className={cn(
        "sticky top-0 hidden h-dvh w-[17.5rem] shrink-0 flex-col border-r border-border bg-sidebar shadow-sm lg:flex",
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
