"use client";

import { useRouter } from "next/navigation";
import { type ReactNode, useEffect } from "react";

import { Spinner } from "@/components/ui";
import { useAuth } from "@/features/auth/hooks/use-auth";

import { AppShell } from "./AppShell";

export interface PrivateLayoutClientProps {
  children: ReactNode;
}

export function PrivateLayoutClient({ children }: PrivateLayoutClientProps) {
  const router = useRouter();
  const { user, isInitializing } = useAuth();

  useEffect(() => {
    if (!isInitializing && !user) {
      router.replace("/login");
    }
  }, [isInitializing, user, router]);

  if (isInitializing) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <Spinner size="lg" label="Carregando sessão" />
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return <AppShell>{children}</AppShell>;
}
