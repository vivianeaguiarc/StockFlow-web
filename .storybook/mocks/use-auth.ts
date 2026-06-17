import type { AuthContextValue } from "@/providers/auth-provider";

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
  login: async () => ({
    user: storybookAuth.user!,
    tokens: {
      accessToken: "storybook-access-token",
      refreshToken: "storybook-refresh-token",
    },
  }),
  enterDemoMode: () => {},
  logout: async () => {},
};

export function useAuth() {
  return storybookAuth;
}
