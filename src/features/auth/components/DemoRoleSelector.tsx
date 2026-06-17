"use client";

import { useTranslations } from "next-intl";

import { Button } from "@/components/ui";
import { usePermissions } from "@/features/auth/hooks/use-permissions";
import { APP_ROLES, type AppRole } from "@/features/auth/types/roles";
import { useDemoRole } from "@/providers/demo-role-provider";
import { cn } from "@/utils/cn";

export function DemoRoleSelector({ className }: { className?: string }) {
  const t = useTranslations("roles");
  const { demoRole, setDemoRole } = useDemoRole();
  const { roleLabel } = usePermissions();

  if (!demoRole) return null;

  return (
    <div
      className={cn(
        "flex min-w-0 flex-1 flex-col gap-1 rounded-lg border border-border/70 bg-muted/40 p-1 sm:flex-row sm:flex-wrap sm:items-center",
        className,
      )}
      role="group"
      aria-label={t("demoSelectorAria")}
    >
      {APP_ROLES.map((role) => (
        <Button
          key={role}
          type="button"
          size="sm"
          variant={demoRole === role ? "primary" : "ghost"}
          className={cn(
            "h-9 min-h-9 flex-1 px-2 text-[10px] font-semibold uppercase tracking-wide sm:flex-none sm:h-7 sm:min-h-7",
          )}
          aria-pressed={demoRole === role}
          onClick={() => setDemoRole(role as AppRole)}
        >
          {role}
        </Button>
      ))}
      <span className="sr-only">{t("activeProfile", { role: roleLabel ?? demoRole })}</span>
    </div>
  );
}
