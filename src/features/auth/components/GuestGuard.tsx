"use client";

import { type ReactNode, useEffect } from "react";

import { AuthLoadingScreen } from "@/features/auth/components/AuthLoadingScreen";
import { useSession } from "@/features/auth/hooks/use-session";
import { useIsClient } from "@/hooks/use-is-client";
import { useRouter } from "@/i18n/routing";

export interface GuestGuardProps {
  children: ReactNode;
  redirectUrl?: string;
}

export function GuestGuard({ children, redirectUrl = "/dashboard" }: GuestGuardProps) {
  const isClient = useIsClient();
  const router = useRouter();
  const { isAuthenticated, isLoading } = useSession();

  useEffect(() => {
    if (!isClient || isLoading || !isAuthenticated) return;

    router.replace(redirectUrl);
  }, [isAuthenticated, isClient, isLoading, router, redirectUrl]);

  if (!isClient || isLoading) {
    return <AuthLoadingScreen label="Carregando" />;
  }

  if (isAuthenticated) {
    return <AuthLoadingScreen label="Redirecionando..." />;
  }

  return <>{children}</>;
}
