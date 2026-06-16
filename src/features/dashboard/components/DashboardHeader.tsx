"use client";

import { Badge } from "@/components/ui";
import { useSession } from "@/features/auth/hooks/use-session";
import { cn } from "@/utils/cn";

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

function formatTodayDate(): string {
  return new Intl.DateTimeFormat("pt-BR", {
    weekday: "long",
    day: "numeric",
    month: "long",
  }).format(new Date());
}

export function DashboardHeader() {
  const { user } = useSession();
  const greeting = getGreeting();
  const displayName = getDisplayName(user?.name, user?.email);

  return (
    <header
      className={cn(
        "flex flex-col gap-4 border-b border-border/70 pb-6 sm:flex-row sm:items-end sm:justify-between",
      )}
    >
      <div className="flex flex-col gap-2">
        <p className="text-sm font-medium text-primary">{greeting},</p>
        <h1 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
          {displayName}
        </h1>
        <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
          Visão geral do estoque, alertas críticos e movimentações mais recentes do seu negócio.
        </p>
      </div>
      <Badge variant="outline" size="md" className="w-fit capitalize">
        {formatTodayDate()}
      </Badge>
    </header>
  );
}
