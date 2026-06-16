import type { AuthTokens } from "@/types";

const STORAGE_KEYS = {
  accessToken: "stockflow_accessToken",
  refreshToken: "stockflow_refreshToken",
} as const;

function getStorage(): Storage | null {
  if (typeof window === "undefined") return null;
  return window.localStorage;
}

export function getAccessToken(): string | null {
  const storage = getStorage();
  return storage?.getItem(STORAGE_KEYS.accessToken) ?? null;
}

export function getRefreshToken(): string | null {
  const storage = getStorage();
  return storage?.getItem(STORAGE_KEYS.refreshToken) ?? null;
}

export function setTokens(tokens: AuthTokens): void {
  const storage = getStorage();
  if (!storage) return;

  storage.setItem(STORAGE_KEYS.accessToken, tokens.accessToken);
  storage.setItem(STORAGE_KEYS.refreshToken, tokens.refreshToken);
}

export function clearTokens(): void {
  const storage = getStorage();
  if (!storage) return;

  storage.removeItem(STORAGE_KEYS.accessToken);
  storage.removeItem(STORAGE_KEYS.refreshToken);
}
