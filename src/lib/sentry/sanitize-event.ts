import type { Breadcrumb, ErrorEvent } from "@sentry/nextjs";

const SENSITIVE_KEY_PATTERN =
  /(password|passwd|secret|token|authorization|auth|cookie|api[_-]?key|refresh|access|bearer|credential|session)/i;

const REDACTED = "[Filtered]";

function isSensitiveKey(key: string): boolean {
  return SENSITIVE_KEY_PATTERN.test(key);
}

function sanitizePrimitive(value: unknown, key?: string): unknown {
  if (key && isSensitiveKey(key)) {
    return REDACTED;
  }

  if (typeof value === "string") {
    if (/^Bearer\s+/i.test(value)) return REDACTED;
    if (/^eyJ[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\./.test(value)) return REDACTED;
  }

  return value;
}

function sanitizeRecord(
  record?: Record<string, unknown> | null,
): Record<string, unknown> | undefined {
  if (!record) return undefined;

  const sanitized: Record<string, unknown> = {};

  for (const [key, value] of Object.entries(record)) {
    if (isSensitiveKey(key)) {
      sanitized[key] = REDACTED;
      continue;
    }

    if (value && typeof value === "object" && !Array.isArray(value)) {
      sanitized[key] = sanitizeRecord(value as Record<string, unknown>);
      continue;
    }

    sanitized[key] = sanitizePrimitive(value, key);
  }

  return sanitized;
}

function sanitizeHeaders(headers?: Record<string, string>): Record<string, string> | undefined {
  if (!headers) return undefined;

  const sanitized: Record<string, string> = {};

  for (const [key, value] of Object.entries(headers)) {
    sanitized[key] = isSensitiveKey(key) ? REDACTED : (sanitizePrimitive(value, key) as string);
  }

  return sanitized;
}

function sanitizeBreadcrumb(breadcrumb: Breadcrumb): Breadcrumb {
  const next: Breadcrumb = { ...breadcrumb };

  if (next.data) {
    next.data = sanitizeRecord(next.data as Record<string, unknown>);
  }

  if (typeof next.message === "string" && SENSITIVE_KEY_PATTERN.test(next.message)) {
    next.message = REDACTED;
  }

  return next;
}

/**
 * Remove tokens, senhas, headers Authorization e payloads sensíveis antes do envio ao Sentry.
 */
export function sanitizeSentryEvent(event: ErrorEvent): ErrorEvent | null {
  const sanitized: ErrorEvent = { ...event };

  if (sanitized.request) {
    sanitized.request = {
      ...sanitized.request,
      headers: sanitizeHeaders(sanitized.request.headers),
      cookies: undefined,
      data: sanitizeRecord(sanitized.request.data as Record<string, unknown>),
      query_string: undefined,
    };
  }

  if (sanitized.user) {
    sanitized.user = {
      id: sanitized.user.id,
      email: sanitized.user.email,
      username: sanitized.user.username,
    };
  }

  if (sanitized.extra) {
    sanitized.extra = sanitizeRecord(sanitized.extra);
  }

  if (sanitized.contexts) {
    sanitized.contexts = sanitizeRecord(sanitized.contexts) as ErrorEvent["contexts"];
  }

  if (sanitized.breadcrumbs) {
    sanitized.breadcrumbs = sanitized.breadcrumbs.map(sanitizeBreadcrumb);
  }

  return sanitized;
}

export function sanitizeSentryBreadcrumb(breadcrumb: Breadcrumb): Breadcrumb | null {
  return sanitizeBreadcrumb(breadcrumb);
}
