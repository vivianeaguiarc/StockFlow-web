import { useAuth } from "@/features/auth/hooks/use-auth";
import { getAccessToken, getRefreshToken } from "@/services/auth/token-storage";

function hasStoredSession(): boolean {
  return Boolean(getAccessToken() && getRefreshToken());
}

export function useSession() {
  const { user, isInitializing, logout, tokens } = useAuth();

  const hasAccessToken = Boolean(getAccessToken() ?? tokens?.accessToken);
  const isAuthenticated = Boolean(user) && hasAccessToken;

  // Só bloqueia a UI quando há tokens a validar — evita spinner infinito em rotas públicas.
  const isLoading = isInitializing && (hasStoredSession() || hasAccessToken);

  return {
    user,
    isAuthenticated,
    isLoading,
    logout,
    tokens,
  };
}
