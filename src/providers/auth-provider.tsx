"use client";

import { useQueryClient } from "@tanstack/react-query";
import type { PropsWithChildren } from "react";
import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

import { authService } from "@/features/auth/services/auth-service";
import { clearSession } from "@/services/auth/session-cleanup";
import { getAccessToken, getRefreshToken, setTokens } from "@/services/auth/token-storage";
import type { AuthTokens, AuthUser, LoginRequest, LoginResponse } from "@/types";

export type AuthContextValue = {
  user: AuthUser | null;
  isInitializing: boolean;
  login: (request: LoginRequest) => Promise<LoginResponse>;
  logout: () => Promise<void>;
  tokens: AuthTokens | null;
};

const AuthContext = createContext<AuthContextValue | null>(null);

function getStoredTokens(): AuthTokens | null {
  const accessToken = getAccessToken();
  const refreshToken = getRefreshToken();

  if (!accessToken || !refreshToken) return null;
  return { accessToken, refreshToken };
}

export function AuthProvider({ children }: PropsWithChildren) {
  const queryClient = useQueryClient();
  const [user, setUser] = useState<AuthUser | null>(null);
  const [tokens, setStoredTokens] = useState<AuthTokens | null>(null);
  const [isInitializing, setIsInitializing] = useState(true);

  const resetLocalSession = useCallback(() => {
    clearSession();
    setStoredTokens(null);
    setUser(null);
    queryClient.clear();
  }, [queryClient]);

  useEffect(() => {
    let cancelled = false;

    async function initSession() {
      const stored = getStoredTokens();

      if (!stored?.accessToken) {
        if (!cancelled) {
          setStoredTokens(null);
          setUser(null);
          setIsInitializing(false);
        }
        return;
      }

      try {
        if (!cancelled) {
          setStoredTokens(stored);
        }

        const me = await authService.getMe();
        if (cancelled) return;
        setUser(me);
      } catch {
        if (!cancelled) {
          resetLocalSession();
        }
      } finally {
        if (!cancelled) {
          setIsInitializing(false);
        }
      }
    }

    void initSession();

    return () => {
      cancelled = true;
    };
  }, [resetLocalSession]);

  const login = useCallback(
    async (request: LoginRequest): Promise<LoginResponse> => {
      setIsInitializing(true);
      try {
        const res = await authService.login(request);
        setTokens(res.tokens);
        setStoredTokens(res.tokens);
        setUser(res.user);
        return res;
      } catch (e) {
        resetLocalSession();
        throw e;
      } finally {
        setIsInitializing(false);
      }
    },
    [resetLocalSession],
  );

  const logout = useCallback(async (): Promise<void> => {
    setIsInitializing(true);
    try {
      await authService.logout();
    } finally {
      resetLocalSession();
      setIsInitializing(false);
    }
  }, [resetLocalSession]);

  const value = useMemo<AuthContextValue>(
    () => ({ user, isInitializing, login, logout, tokens }),
    [user, isInitializing, login, logout, tokens],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth deve ser usado dentro de AuthProvider.");
  }
  return ctx;
}
