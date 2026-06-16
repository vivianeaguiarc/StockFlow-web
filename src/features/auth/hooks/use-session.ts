import { useAuth } from "@/features/auth/hooks/use-auth";
import { getAccessToken } from "@/services/auth/token-storage";

export function useSession() {
  const { user, isInitializing, logout, tokens } = useAuth();

  const hasAccessToken = Boolean(getAccessToken() ?? tokens?.accessToken);
  const isAuthenticated = Boolean(user) && hasAccessToken;

  return {
    user,
    isAuthenticated,
    isLoading: isInitializing,
    logout,
    tokens,
  };
}
