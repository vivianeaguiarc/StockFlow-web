import type { PropsWithChildren } from "react";
import { createContext, useContext } from "react";

import type { AuthTokens } from "@/types";

export type AuthContextValue = {
  tokens: AuthTokens | null;
  // No momento, métodos são placeholders sem lógica.
  setTokens: (tokens: AuthTokens | null) => void;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: PropsWithChildren) {
  const value: AuthContextValue = {
    tokens: null,
    setTokens: () => {
      // placeholder
    },
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth deve ser usado dentro de AuthProvider.");
  }
  return ctx;
}
