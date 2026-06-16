"use client";

import { useSession } from "@/features/auth/hooks/use-session";

function getGreeting(): string {
  const hour = new Date().getHours();

  if (hour < 12) return "Bom dia";
  if (hour < 18) return "Boa tarde";
  return "Boa noite";
}

function getDisplayName(name?: string, email?: string): string {
  if (name?.trim()) return name.trim();
  if (email?.trim()) return email.split("@")[0] ?? "usuário";
  return "usuário";
}

export function DashboardHeader() {
  const { user } = useSession();
  const greeting = getGreeting();
  const displayName = getDisplayName(user?.name, user?.email);

  return (
    <header className="flex flex-col gap-1">
      <p className="text-sm font-medium text-muted-foreground">{greeting},</p>
      <h1 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
        {displayName}
      </h1>
      <p className="text-sm text-muted-foreground">
        Visão geral do estoque e das movimentações mais recentes.
      </p>
    </header>
  );
}
