export function useSession() {
  return {
    user: {
      id: "storybook-user",
      name: "Usuário Storybook",
      email: "storybook@stockflow.app",
      role: "ADMIN",
    },
    isAuthenticated: true,
    isLoading: false,
    isDemoMode: true,
    logout: async () => {},
    tokens: null,
  };
}
