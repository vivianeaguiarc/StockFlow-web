"use client";

import { useRouter } from "next/navigation";
import { type ReactNode, useEffect } from "react";

import { AuthLoadingScreen } from "@/features/auth/components/AuthLoadingScreen";
import { useSession } from "@/features/auth/hooks/use-session";

export interface GuestGuardProps {
  children: ReactNode;
  redirectUrl?: string;
}

export function GuestGuard({ children, redirectUrl = "/dashboard" }: GuestGuardProps) {
  const router = useRouter();
  const { isAuthenticated, isLoading } = useSession();

  useEffect(() => {
    if (isLoading || !isAuthenticated) return;

    router.replace(redirectUrl);
  }, [isAuthenticated, isLoading, router, redirectUrl]);

  if (isLoading) {
    return <AuthLoadingScreen label="Carregando" />;
  }

  if (isAuthenticated) {
    return null;
  }

  return <>{children}</>;
}
