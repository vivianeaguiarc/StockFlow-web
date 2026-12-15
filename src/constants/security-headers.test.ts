import { describe, expect, it } from "vitest";

import {
  buildContentSecurityPolicy,
  createCspNonce,
  SECURITY_HEADERS,
} from "@/constants/security-headers";

function directive(policy: string, name: string): string | undefined {
  return policy
    .split("; ")
    .find((entry) => entry.startsWith(`${name} `))
    ?.slice(name.length + 1);
}

describe("buildContentSecurityPolicy", () => {
  it("em produção só executa scripts com o nonce da resposta", () => {
    const policy = buildContentSecurityPolicy({ nonce: "abc123", isDev: false });
    const scriptSrc = directive(policy, "script-src");

    expect(scriptSrc).toBe("'self' 'nonce-abc123' 'strict-dynamic'");
    expect(scriptSrc).not.toContain("unsafe-inline");
    expect(scriptSrc).not.toContain("unsafe-eval");
  });

  it("libera eval apenas em desenvolvimento", () => {
    const policy = buildContentSecurityPolicy({ nonce: "abc123", isDev: true });

    expect(directive(policy, "script-src")).toContain("'unsafe-eval'");
  });

  it("permite o service worker da própria origem apesar do 'strict-dynamic'", () => {
    const policy = buildContentSecurityPolicy({ nonce: "abc123", isDev: false });

    expect(directive(policy, "worker-src")).toBe("'self'");
  });

  it("mantém as proteções de enquadramento, base e objetos", () => {
    const policy = buildContentSecurityPolicy({ nonce: "abc123", isDev: false });

    expect(directive(policy, "frame-ancestors")).toBe("'none'");
    expect(directive(policy, "base-uri")).toBe("'self'");
    expect(directive(policy, "object-src")).toBe("'none'");
  });
});

describe("createCspNonce", () => {
  it("gera valores diferentes e seguros para o header", () => {
    const nonces = new Set(Array.from({ length: 50 }, () => createCspNonce()));

    expect(nonces.size).toBe(50);
    for (const nonce of nonces) {
      expect(nonce).toMatch(/^[A-Za-z0-9+/]+=*$/);
    }
  });
});

describe("SECURITY_HEADERS", () => {
  it("não define CSP estática: ela é montada por requisição no proxy", () => {
    expect(SECURITY_HEADERS.map((header) => header.key)).not.toContain("Content-Security-Policy");
  });
});
