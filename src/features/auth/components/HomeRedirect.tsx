"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

import { AuthLoadingScreen } from "@/features/auth/components/AuthLoadingScreen";
import { useSession } from "@/features/auth/hooks/use-session";

export function HomeRedirect() {
  const router = useRouter();
  const { isAuthenticated, isLoading } = useSession();

  useEffect(() => {
    if (isLoading) return;

    router.replace(isAuthenticated ? "/dashboard" : "/login");
  }, [isAuthenticated, isLoading, router]);

  return <AuthLoadingScreen label="Redirecionando" />;
}
