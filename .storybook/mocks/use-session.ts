export function useSession() {
  return {
    user: {
      id: "storybook-user",
      name: "Usuário Storybook",
      email: "storybook@stockflow.app",
    },
    isAuthenticated: true,
    isLoading: false,
    isDemoMode: false,
    logout: async () => {},
    tokens: null,
  };
}
