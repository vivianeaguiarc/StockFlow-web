"use client";

import type { PropsWithChildren } from "react";
import React, { createContext, useContext, useEffect, useMemo, useState } from "react";

import { authService } from "@/features/auth/services/auth-service";
import {
  clearTokens,
  getAccessToken,
  getRefreshToken,
  setTokens,
} from "@/services/auth/token-storage";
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
  const [user, setUser] = useState<AuthUser | null>(null);
  const [tokens, setStoredTokens] = useState<AuthTokens | null>(null);
  const [isInitializing, setIsInitializing] = useState(true);

  useEffect(() => {
    let cancelled = false;

    async function initSession() {
      try {
        const stored = getStoredTokens();
        setStoredTokens(stored);

        if (!stored?.accessToken) {
          setUser(null);
          return;
        }

        const me = await authService.getMe();
        if (cancelled) return;
        setUser(me);
      } catch {
        clearTokens();
        if (cancelled) return;
        setStoredTokens(null);
        setUser(null);
      } finally {
        if (cancelled) return;
        setIsInitializing(false);
      }
    }

    initSession();
    return () => {
      cancelled = true;
    };
  }, []);

  const login = async (request: LoginRequest): Promise<LoginResponse> => {
    setIsInitializing(true);
    try {
      const res = await authService.login(request);
      setTokens(res.tokens);
      setStoredTokens(res.tokens);
      setUser(res.user);
      return res;
    } catch (e) {
      clearTokens();
      setStoredTokens(null);
      setUser(null);
      throw e;
    } finally {
      setIsInitializing(false);
    }
  };

  const logout = async (): Promise<void> => {
    setIsInitializing(true);
    try {
      await authService.logout();
    } finally {
      clearTokens();
      setStoredTokens(null);
      setUser(null);
      setIsInitializing(false);
    }
  };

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
