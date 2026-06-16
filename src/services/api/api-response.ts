/**
 * Utilitários para normalizar envelopes de resposta da API StockFlow (NestJS).
 */
export function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export function unwrapApiData(data: unknown): Record<string, unknown> | null {
  if (!isPlainObject(data)) return null;

  if (isPlainObject(data.data)) {
    return data.data;
  }

  return data;
}

export function extractApiErrorMessage(payload: unknown): string | undefined {
  if (typeof payload === "string" && payload.trim()) {
    return payload.trim();
  }

  if (!isPlainObject(payload)) return undefined;

  const candidates = [payload.message, payload.error, payload.detail, payload.title];

  for (const candidate of candidates) {
    if (typeof candidate === "string" && candidate.trim()) {
      return candidate.trim();
    }
  }

  return undefined;
}
