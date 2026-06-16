/**
 * Logging controlado apenas em desenvolvimento.
 * Nunca use para tokens, credenciais ou payloads sensíveis.
 */
export function devError(message: string, context?: Record<string, unknown>): void {
  if (process.env.NODE_ENV !== "development") return;

  if (context) {
    console.error(`[StockFlow] ${message}`, context);
    return;
  }

  console.error(`[StockFlow] ${message}`);
}
