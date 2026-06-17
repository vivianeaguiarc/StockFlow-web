"use client";

import { useTranslations } from "next-intl";

import { useAuth } from "@/features/auth/hooks/use-auth";
import { useLogout } from "@/features/auth/hooks/use-logout";
import { usePermissions } from "@/features/auth/hooks/use-permissions";
import { useRouter } from "@/i18n/routing";
import { cn } from "@/utils/cn";

export interface UserMenuProps {
  className?: string;
  /** Rodapé da sidebar — largura total, sem margens internas do layout */
  variant?: "default" | "sidebar";
}

function getUserDisplayName(
  name: string | undefined,
  email: string | undefined,
  fallback: string,
): string {
  if (name?.trim()) return name;
  if (email?.trim()) return email.split("@")[0] ?? fallback;
  return fallback;
}

function getUserInitials(
  name: string | undefined,
  email: string | undefined,
  fallback: string,
): string {
  const display = getUserDisplayName(name, email, fallback);
  const parts = display.split(/\s+/).filter(Boolean);

  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  }

  return display.slice(0, 2).toUpperCase();
}

export function UserMenu({ className, variant = "default" }: UserMenuProps) {
  const t = useTranslations("profile");
  const router = useRouter();
  const { user } = useAuth();
  const { mutateAsync: logout, isPending: isLoggingOut } = useLogout();
  const { roleLabel } = usePermissions();

  const displayName = getUserDisplayName(user?.name, user?.email, t("demoUser"));
  const initials = getUserInitials(user?.name, user?.email, t("demoUser"));

  const handleLogout = async () => {
    await logout();
    router.replace("/login");
  };

  const isSidebar = variant === "sidebar";

  return (
    <div
      className={cn(
        "flex w-full items-start gap-3",
        isSidebar
          ? "border-t border-border bg-surface/90 px-4 py-3 backdrop-blur-sm"
          : "rounded-lg border border-border/70 bg-surface px-2.5 py-2 shadow-sm",
        className,
      )}
    >
      <div
        className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary"
        aria-hidden="true"
      >
        {initials}
      </div>

      <div className="min-w-0 flex-1 leading-none">
        <p className="truncate text-sm font-medium text-foreground">{displayName}</p>
        {roleLabel && isSidebar ? (
          <p className="mt-0.5 truncate text-[10px] font-medium uppercase tracking-wide text-primary">
            {roleLabel}
          </p>
        ) : null}
        {user?.email ? (
          <p className="mt-0.5 truncate text-[11px] text-muted-foreground">{user.email}</p>
        ) : null}
        <button
          type="button"
          className="mt-1 text-[11px] font-medium text-muted-foreground transition-colors hover:text-foreground disabled:opacity-50"
          onClick={handleLogout}
          disabled={isLoggingOut}
        >
          {isLoggingOut ? t("loggingOut") : t("logout")}
        </button>
      </div>
    </div>
  );
}
