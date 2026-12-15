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

/** Valor imprevisível e novo a cada requisição (base64 de um UUID v4). */
export function createCspNonce(): string {
  return btoa(crypto.randomUUID());
}

type ContentSecurityPolicyOptions = {
  nonce: string;
  isDev: boolean;
};

/**
 * CSP das páginas, montada por requisição no `proxy.ts`.
 *
 * - `script-src`: só scripts com o nonce desta resposta. `'strict-dynamic'`
 *   estende a confiança aos chunks que esses scripts carregam (imports
 *   dinâmicos) e faz o navegador ignorar `'self'` e `'unsafe-inline'` ali.
 *   `'unsafe-eval'` só em desenvolvimento (o React usa `eval` para depuração).
 * - `worker-src 'self'`: sem ela, o service worker cairia na regra de
 *   `script-src`, onde `'self'` deixa de valer por causa do `'strict-dynamic'`.
 * - `style-src` mantém `'unsafe-inline'`: atributos `style` (Recharts, barras de
 *   progresso) não aceitam nonce, e um nonce aqui anularia o `'unsafe-inline'`.
 *   Injeção de estilo tem impacto bem menor que injeção de script.
 */
export function buildContentSecurityPolicy({ nonce, isDev }: ContentSecurityPolicyOptions): string {
  const apiOrigin = resolveApiConnectOrigins();
  const scriptSources = ["'self'", `'nonce-${nonce}'`, "'strict-dynamic'"];
  if (isDev) scriptSources.push("'unsafe-eval'");

  return [
    "default-src 'self'",
    `script-src ${scriptSources.join(" ")}`,
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: blob: https:",
    "font-src 'self' data:",
    `connect-src 'self' ${apiOrigin} https://*.ingest.sentry.io https://*.ingest.us.sentry.io wss: ws:`,
    "worker-src 'self'",
    "manifest-src 'self'",
    "frame-ancestors 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "object-src 'none'",
  ].join("; ");
}

/**
 * Headers de segurança aplicados em todas as rotas (OWASP / hardening).
 * A `Content-Security-Policy` não está aqui: precisa de um nonce novo por
 * requisição e é definida no `proxy.ts`.
 */
export const SECURITY_HEADERS: SecurityHeader[] = [
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
  },
  { key: "X-DNS-Prefetch-Control", value: "on" },
];
