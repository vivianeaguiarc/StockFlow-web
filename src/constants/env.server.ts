import { parseDemoAuthFlag } from "@/constants/env.shared";

/**
 * Leitura de flags de demo no servidor (runtime).
 * Use em Server Components / layout — não importar em Client Components.
 *
 * Ordem de precedência:
 * 1. NEXT_PUBLIC_ENABLE_DEMO_AUTH (build + runtime no servidor)
 * 2. ENABLE_DEMO_AUTH (runtime — ideal para Vercel sem rebuild)
 */
export function getDemoAuthEnabled(): boolean {
  return (
    parseDemoAuthFlag(process.env.NEXT_PUBLIC_ENABLE_DEMO_AUTH) ||
    parseDemoAuthFlag(process.env.ENABLE_DEMO_AUTH)
  );
}

/**
 * Fallback seguro apenas para `next dev` local quando nenhuma flag está definida.
 * Em produção retorna sempre `false`.
 */
export function getDemoAuthDevFallback(): boolean {
  if (process.env.NODE_ENV === "production") return false;

  const explicitPublic = process.env.NEXT_PUBLIC_ENABLE_DEMO_AUTH?.trim();
  const explicitServer = process.env.ENABLE_DEMO_AUTH?.trim();

  if (explicitPublic === "false" || explicitServer === "false") return false;
  if (explicitPublic || explicitServer) return false;

  return true;
}

export function resolveDemoAuthEnabled(): boolean {
  return getDemoAuthEnabled() || getDemoAuthDevFallback();
}
