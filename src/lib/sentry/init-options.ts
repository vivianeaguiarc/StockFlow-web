import type { BrowserOptions, EdgeOptions, NodeOptions } from "@sentry/nextjs";

import { sanitizeSentryBreadcrumb, sanitizeSentryEvent } from "@/lib/sentry/sanitize-event";

const SENTRY_DSN = process.env.NEXT_PUBLIC_SENTRY_DSN;

function getTracesSampleRate(): number {
  return process.env.NODE_ENV === "production" ? 0.1 : 1;
}

const sharedOptions = {
  dsn: SENTRY_DSN,
  enabled: Boolean(SENTRY_DSN),
  environment: process.env.VERCEL_ENV ?? process.env.NODE_ENV ?? "development",
  tracesSampleRate: getTracesSampleRate(),
  sendDefaultPii: false,
  beforeSend: sanitizeSentryEvent,
  beforeBreadcrumb: sanitizeSentryBreadcrumb,
  ignoreErrors: ["ResizeObserver loop limit exceeded", "ResizeObserver loop completed"],
} satisfies Partial<BrowserOptions>;

export function getBrowserSentryOptions(): BrowserOptions {
  return {
    ...sharedOptions,
    integrations: (defaults) => defaults,
  };
}

export function getServerSentryOptions(): NodeOptions {
  return {
    ...sharedOptions,
  };
}

export function getEdgeSentryOptions(): EdgeOptions {
  return {
    ...sharedOptions,
  };
}
