/** Normaliza flags booleanas vindas de env (Vercel, .env.local, etc.). */
export function parseDemoAuthFlag(value: string | undefined): boolean {
  if (!value) return false;
  const normalized = value.trim().toLowerCase();
  return normalized === "true" || normalized === "1";
}
