"use client";

import { useQueryClient } from "@tanstack/react-query";
import type { PropsWithChildren } from "react";
import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

import { DEMO_TOKENS, DEMO_USER } from "@/features/auth/constants/demo-auth";
import { authService } from "@/features/auth/services/auth-service";
import { useEnvConfig } from "@/providers/env-config-provider";
import {
  activateDemoSession,
  clearDemoSession,
  isDemoSessionActive,
} from "@/services/auth/demo-session";
import { clearSession } from "@/services/auth/session-cleanup";
import { getAccessToken, getRefreshToken, setTokens } from "@/services/auth/token-storage";
import type { AuthTokens, AuthUser, LoginRequest, LoginResponse } from "@/types";

export type AuthContextValue = {
  user: AuthUser | null;
  isInitializing: boolean;
  isDemoMode: boolean;
  login: (request: LoginRequest) => Promise<LoginResponse>;
  enterDemoMode: () => void;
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

function restoreDemoSession(isDemoAuthEnabled: boolean): { user: AuthUser; tokens: AuthTokens } {
  activateDemoSession(isDemoAuthEnabled);
  setTokens(DEMO_TOKENS);

  return { user: DEMO_USER, tokens: DEMO_TOKENS };
}

function isDemoTokenPair(tokens: AuthTokens): boolean {
  return tokens.accessToken === DEMO_TOKENS.accessToken;
}

export function AuthProvider({ children }: PropsWithChildren) {
  const queryClient = useQueryClient();
  const { isDemoAuthEnabled } = useEnvConfig();
  const [user, setUser] = useState<AuthUser | null>(null);
  const [tokens, setStoredTokens] = useState<AuthTokens | null>(null);
  const [isDemoMode, setIsDemoMode] = useState(false);
  const [isInitializing, setIsInitializing] = useState(true);

  const resetLocalSession = useCallback(() => {
    clearSession();
    setStoredTokens(null);
    setUser(null);
    setIsDemoMode(false);
    queryClient.clear();
  }, [queryClient]);

  useEffect(() => {
    let cancelled = false;

    async function initSession() {
      if (isDemoAuthEnabled && isDemoSessionActive(isDemoAuthEnabled)) {
        const demo = restoreDemoSession(isDemoAuthEnabled);

        if (!cancelled) {
          setUser(demo.user);
          setStoredTokens(demo.tokens);
          setIsDemoMode(true);
          setIsInitializing(false);
        }

        return;
      }

      const stored = getStoredTokens();

      if (!stored?.accessToken) {
        if (!cancelled) {
          setStoredTokens(null);
          setUser(null);
          setIsDemoMode(false);
          setIsInitializing(false);
        }
        return;
      }

      if (isDemoTokenPair(stored)) {
        if (isDemoAuthEnabled && isDemoSessionActive(isDemoAuthEnabled)) {
          if (!cancelled) {
            setUser(DEMO_USER);
            setStoredTokens(stored);
            setIsDemoMode(true);
            setIsInitializing(false);
          }
          return;
        }

        if (!cancelled) {
          resetLocalSession();
          setIsInitializing(false);
        }
        return;
      }

      try {
        if (!cancelled) {
          setStoredTokens(stored);
          setIsDemoMode(false);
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
  }, [isDemoAuthEnabled, resetLocalSession]);

  const login = useCallback(
    async (request: LoginRequest): Promise<LoginResponse> => {
      clearDemoSession();
      setIsDemoMode(false);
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

  const enterDemoMode = useCallback(() => {
    if (!isDemoAuthEnabled) return;

    setIsInitializing(true);

    try {
      const demo = restoreDemoSession(isDemoAuthEnabled);
      setStoredTokens(demo.tokens);
      setUser(demo.user);
      setIsDemoMode(true);
    } finally {
      setIsInitializing(false);
    }
  }, [isDemoAuthEnabled]);

  const logout = useCallback(async (): Promise<void> => {
    setIsInitializing(true);
    try {
      if (!isDemoMode) {
        await authService.logout();
      }
    } finally {
      resetLocalSession();
      setIsInitializing(false);
    }
  }, [isDemoMode, resetLocalSession]);

  const value = useMemo<AuthContextValue>(
    () => ({ user, isInitializing, isDemoMode, login, enterDemoMode, logout, tokens }),
    [user, isInitializing, isDemoMode, login, enterDemoMode, logout, tokens],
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
