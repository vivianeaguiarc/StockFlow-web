"use client";

import { usePathname, useRouter } from "next/navigation";
import { type ReactNode, useEffect } from "react";

import { AuthLoadingScreen } from "@/features/auth/components/AuthLoadingScreen";
import { useSession } from "@/features/auth/hooks/use-session";

export interface AuthGuardProps {
  children: ReactNode;
  fallbackUrl?: string;
}

function buildLoginRedirectUrl(pathname: string, fallbackUrl: string): string {
  if (!pathname || pathname === "/login") {
    return fallbackUrl;
  }

  return `${fallbackUrl}?redirect=${encodeURIComponent(pathname)}`;
}

export function AuthGuard({ children, fallbackUrl = "/login" }: AuthGuardProps) {
  const router = useRouter();
  const pathname = usePathname();
  const { isAuthenticated, isLoading } = useSession();

  useEffect(() => {
    if (isLoading || isAuthenticated) return;

    router.replace(buildLoginRedirectUrl(pathname, fallbackUrl));
  }, [isAuthenticated, isLoading, pathname, router, fallbackUrl]);

  if (isLoading) {
    return <AuthLoadingScreen />;
  }

  if (!isAuthenticated) {
    return null;
  }

  return <>{children}</>;
}
