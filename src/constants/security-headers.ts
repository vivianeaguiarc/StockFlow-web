type SecurityHeader = {
  key: string;
  value: string;
};

function resolveApiConnectOrigins(): string {
  const configured = process.env.NEXT_PUBLIC_API_URL?.trim();

  if (!configured) {
    return "https://*.onrender.com";
  }

  try {
    return new URL(configured).origin;
  } catch {
    return "https://*.onrender.com";
  }
}

function buildContentSecurityPolicy(): string {
  const apiOrigin = resolveApiConnectOrigins();

  return [
    "default-src 'self'",
    "script-src 'self' 'unsafe-inline' 'unsafe-eval'",
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: blob: https:",
    "font-src 'self' data:",
    `connect-src 'self' ${apiOrigin} https://*.ingest.sentry.io https://*.ingest.us.sentry.io wss: ws:`,
    "frame-ancestors 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "object-src 'none'",
  ].join("; ");
}

/** Headers de segurança aplicados em todas as rotas (OWASP / hardening). */
export const SECURITY_HEADERS: SecurityHeader[] = [
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
  },
  { key: "X-DNS-Prefetch-Control", value: "on" },
  { key: "Content-Security-Policy", value: buildContentSecurityPolicy() },
];
