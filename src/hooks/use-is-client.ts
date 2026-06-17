"use client";

import { useSyncExternalStore } from "react";

/**
 * Retorna `false` no SSR e na hidratação inicial; `true` após montar no client.
 * Evita mismatch quando o estado depende de localStorage / sessão.
 */
export function useIsClient(): boolean {
  return useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
}
