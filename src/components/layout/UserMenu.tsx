"use client";

import { useRouter } from "next/navigation";

import { Button } from "@/components/ui";
import { useAuth } from "@/features/auth/hooks/use-auth";
import { useLogout } from "@/features/auth/hooks/use-logout";
import { cn } from "@/utils/cn";

export interface UserMenuProps {
  className?: string;
}

function getUserDisplayName(name?: string, email?: string): string {
  if (name?.trim()) return name;
  if (email?.trim()) return email.split("@")[0] ?? "Usuário";
  return "Usuário";
}

function getUserInitials(name?: string, email?: string): string {
  const display = getUserDisplayName(name, email);
  const parts = display.split(/\s+/).filter(Boolean);

  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  }

  return display.slice(0, 2).toUpperCase();
}

export function UserMenu({ className }: UserMenuProps) {
  const router = useRouter();
  const { user } = useAuth();
  const { mutateAsync: logout, isPending: isLoggingOut } = useLogout();

  const displayName = getUserDisplayName(user?.name, user?.email);
  const initials = getUserInitials(user?.name, user?.email);

  const handleLogout = async () => {
    await logout();
    router.replace("/login");
  };

  return (
    <div
      className={cn(
        "flex items-center gap-2 rounded-xl border border-border/70 bg-surface px-2 py-1.5 shadow-sm sm:gap-3 sm:px-3",
        className,
      )}
    >
      <div className="hidden text-right sm:block">
        <p className="text-sm font-medium leading-none text-foreground">{displayName}</p>
        {user?.email ? (
          <p className="mt-1 max-w-[12rem] truncate text-xs text-muted-foreground">{user.email}</p>
        ) : null}
      </div>

      <div
        className="flex size-9 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary ring-2 ring-primary/15"
        aria-hidden="true"
      >
        {initials}
      </div>

      <Button variant="ghost" size="sm" onClick={handleLogout} disabled={isLoggingOut}>
        {isLoggingOut ? "Saindo..." : "Sair"}
      </Button>
    </div>
  );
}
