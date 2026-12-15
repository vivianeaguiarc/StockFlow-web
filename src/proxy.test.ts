import { NextRequest } from "next/server";
import { describe, expect, it, vi } from "vitest";

import { proxy } from "@/proxy";

// O setup global substitui o roteamento por mocks de componente; aqui o
// next-intl precisa da configuração real de idiomas.
vi.unmock("@/i18n/routing");

function nonceOf(policy: string | null): string | undefined {
  return policy?.match(/'nonce-([^']+)'/)?.[1];
}

/** Headers de requisição repassados à renderização (`NextResponse.next({ request })`). */
function forwardedRequestHeader(response: Response, name: string): string | null {
  return response.headers.get(`x-middleware-request-${name.toLowerCase()}`);
}

describe("proxy", () => {
  it("envia a CSP na resposta e repassa o mesmo nonce para a renderização", () => {
    const response = proxy(new NextRequest("http://localhost/pt-BR/dashboard"));

    const policy = response.headers.get("Content-Security-Policy");
    const nonce = nonceOf(policy);

    expect(nonce).toBeTruthy();
    expect(forwardedRequestHeader(response, "x-nonce")).toBe(nonce);
    expect(forwardedRequestHeader(response, "Content-Security-Policy")).toBe(policy);
    // O next-intl continua repassando o idioma resolvido.
    expect(forwardedRequestHeader(response, "x-next-intl-locale")).toBe("pt-BR");
  });

  it("gera um nonce novo a cada requisição", () => {
    const first = proxy(new NextRequest("http://localhost/pt-BR/products"));
    const second = proxy(new NextRequest("http://localhost/pt-BR/products"));

    expect(nonceOf(first.headers.get("Content-Security-Policy"))).not.toBe(
      nonceOf(second.headers.get("Content-Security-Policy")),
    );
  });

  it("mantém o redirecionamento de idioma e aplica a CSP nele também", () => {
    const response = proxy(new NextRequest("http://localhost/products"));

    expect(response.status).toBeGreaterThanOrEqual(300);
    expect(response.status).toBeLessThan(400);
    expect(response.headers.get("location")).toMatch(/\/pt-BR\/products$/);
    expect(response.headers.get("Content-Security-Policy")).toContain("'nonce-");
  });
});
