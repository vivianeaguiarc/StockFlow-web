"use client";

import { useEffect } from "react";

import { AuthLoadingScreen } from "@/features/auth/components/AuthLoadingScreen";
import { useSession } from "@/features/auth/hooks/use-session";
import { useRouter } from "@/i18n/routing";

export function HomeRedirect() {
  const router = useRouter();
  const { isAuthenticated, isLoading } = useSession();

  useEffect(() => {
    if (isLoading) return;

    router.replace(isAuthenticated ? "/dashboard" : "/login");
  }, [isAuthenticated, isLoading, router]);

  return <AuthLoadingScreen label="Redirecionando" />;
}
