import { NextRequest } from "next/server";
import createMiddleware from "next-intl/middleware";

import { buildContentSecurityPolicy, createCspNonce } from "@/constants/security-headers";
import { routing } from "@/i18n/routing";

const handleI18nRouting = createMiddleware(routing);

/**
 * Roteamento de idioma (next-intl) + CSP com nonce por requisição.
 *
 * O Next lê o nonce do header `Content-Security-Policy` da *requisição* e o
 * aplica sozinho nos scripts que gera. O next-intl copia os headers da
 * requisição que recebe para a resposta que monta (`next`/`rewrite`), então
 * basta entregar a ele uma requisição que já carrega a política.
 */
export function proxy(request: NextRequest) {
  const nonce = createCspNonce();
  const contentSecurityPolicy = buildContentSecurityPolicy({
    nonce,
    isDev: process.env.NODE_ENV === "development",
  });

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-nonce", nonce);
  requestHeaders.set("Content-Security-Policy", contentSecurityPolicy);

  const response = handleI18nRouting(new NextRequest(request, { headers: requestHeaders }));
  response.headers.set("Content-Security-Policy", contentSecurityPolicy);

  return response;
}

export const config = {
  matcher: ["/((?!api|_next|_vercel|monitoring|.*\\..*).*)"],
};
