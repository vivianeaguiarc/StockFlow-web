import { DEMO_USER } from "@/features/auth/constants/demo-auth";
import { useAuth } from "@/features/auth/hooks/use-auth";
import { useIsDemoAuthEnabled } from "@/providers/env-config-provider";
import { isDemoSessionActive } from "@/services/auth/demo-session";
import { getAccessToken, getRefreshToken } from "@/services/auth/token-storage";

function hasStoredSession(): boolean {
  return Boolean(getAccessToken() && getRefreshToken());
}

export function useSession() {
  const { user, isInitializing, isDemoMode, logout, tokens } = useAuth();
  const isDemoAuthEnabled = useIsDemoAuthEnabled();

  const hasAccessToken = Boolean(getAccessToken() ?? tokens?.accessToken);
  const demoActive = isDemoAuthEnabled && isDemoSessionActive(isDemoAuthEnabled);

  // Sessão demo persiste em localStorage — reconhecer antes do React re-renderizar o contexto.
  const isAuthenticated = demoActive ? hasAccessToken : Boolean(user) && hasAccessToken;

  const resolvedUser = user ?? (demoActive ? DEMO_USER : null);

  // Só bloqueia a UI quando há tokens reais a validar na API.
  const isLoading = isInitializing && (hasStoredSession() || hasAccessToken) && !demoActive;

  return {
    user: resolvedUser,
    isAuthenticated,
    isDemoMode: isDemoMode || demoActive,
    isLoading,
    logout,
    tokens,
  };
}
