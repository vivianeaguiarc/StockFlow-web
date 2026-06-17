import type { PropsWithChildren } from "react";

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

const storybookAuth: AuthContextValue = {
  user: {
    id: "storybook-user",
    name: "Usuário Storybook",
    email: "storybook@stockflow.app",
    role: "ADMIN",
  },
  isInitializing: false,
  isDemoMode: true,
  tokens: null,
  login: async (_request: LoginRequest): Promise<LoginResponse> => ({
    user: storybookAuth.user!,
    tokens: {
      accessToken: "storybook-access-token",
      refreshToken: "storybook-refresh-token",
    },
  }),
  enterDemoMode: () => {},
  logout: async () => {},
};

export function AuthProvider({ children }: PropsWithChildren) {
  return children;
}

export function useAuth() {
  return storybookAuth;
}
