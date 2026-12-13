import { AxiosError, AxiosHeaders, type InternalAxiosRequestConfig } from "axios";
import { describe, expect, it } from "vitest";

import { sanitizeApiError } from "@/services/api/sanitize-api-error";

const config = { headers: new AxiosHeaders() } as InternalAxiosRequestConfig;

function httpError(status: number, data?: unknown): AxiosError {
  return new AxiosError("Request failed", "ERR_BAD_REQUEST", config, null, {
    status,
    statusText: "",
    data,
    headers: {},
    config,
  });
}

function transportError(code: string, message = "Network Error"): AxiosError {
  return new AxiosError(message, code, config, null, undefined);
}

describe("sanitizeApiError", () => {
  describe("respostas HTTP", () => {
    it("401 sempre usa a mensagem padrão e marca sessão expirada", () => {
      const result = sanitizeApiError(httpError(401, { message: "jwt expired for user 42" }));

      expect(result).toMatchObject({
        statusCode: 401,
        isSessionExpired: true,
        isNotFound: false,
        isNetworkError: false,
      });
      expect(result.message).toBe(
        "Sua sessão expirou ou o token é inválido. Faça login novamente.",
      );
    });

    it("403 ignora a mensagem do backend", () => {
      const result = sanitizeApiError(httpError(403, { message: "role OPERATOR cannot DELETE" }));

      expect(result.statusCode).toBe(403);
      expect(result.message).toBe("Você não tem permissão para realizar esta ação.");
    });

    it("404 marca isNotFound", () => {
      const result = sanitizeApiError(httpError(404));

      expect(result.isNotFound).toBe(true);
      expect(result.statusCode).toBe(404);
    });

    it.each([400, 409, 422])("%i repassa mensagem segura do backend", (status) => {
      const result = sanitizeApiError(httpError(status, { message: "SKU já cadastrado" }));

      expect(result.message).toBe("SKU já cadastrado");
    });

    it.each([400, 409, 422])("%i descarta mensagem com detalhes internos", (status) => {
      const result = sanitizeApiError(
        httpError(status, { message: "PrismaClientKnownRequestError: Unique constraint failed" }),
      );

      expect(result.message).not.toMatch(/prisma/i);
    });

    it("extrai a mensagem de campos alternativos (error, detail, title)", () => {
      expect(sanitizeApiError(httpError(409, { error: "Conflito de estoque" })).message).toBe(
        "Conflito de estoque",
      );
      expect(sanitizeApiError(httpError(409, { detail: "Detalhe seguro" })).message).toBe(
        "Detalhe seguro",
      );
    });

    it("trunca mensagens longas (> 240 caracteres) para a padrão do status", () => {
      const result = sanitizeApiError(httpError(400, { message: "a".repeat(300) }));

      expect(result.message).toBe(
        "Não foi possível processar a solicitação. Verifique os dados informados.",
      );
    });

    it.each([500, 502, 503])("%i nunca expõe a mensagem do backend", (status) => {
      const result = sanitizeApiError(
        httpError(status, { message: "at Object.<anonymous> (x.js)" }),
      );

      expect(result.statusCode).toBe(status);
      expect(result.message).toBe(
        "API fora do ar ou com instabilidade. Tente novamente em instantes.",
      );
    });

    it("status sem mensagem padrão (ex.: 418) repassa mensagem segura", () => {
      expect(sanitizeApiError(httpError(418, { message: "Sou um bule" })).message).toBe(
        "Sou um bule",
      );
    });
  });

  describe("erros de transporte (sem resposta)", () => {
    it("timeout (ECONNABORTED) é erro de rede, não CORS", () => {
      const result = sanitizeApiError(
        transportError("ECONNABORTED", "timeout of 15000ms exceeded"),
      );

      expect(result).toMatchObject({ isNetworkError: true, isCorsError: false });
      expect(result.statusCode).toBeUndefined();
    });

    it("ERR_NETWORK é sempre classificado como CORS (comportamento atual — achado A6)", () => {
      // Queda de conexão, DNS ou API fora do ar também chegam como ERR_NETWORK;
      // o ramo dedicado a ERR_NETWORK em sanitize-api-error.ts é inalcançável hoje.
      const result = sanitizeApiError(transportError("ERR_NETWORK"));

      expect(result).toMatchObject({ isCorsError: true, isNetworkError: true });
      expect(result.message).toMatch(/CORS/);
    });
  });

  describe("erros genéricos", () => {
    it("repassa mensagem segura de Error comum (ex.: normalizadores)", () => {
      expect(sanitizeApiError(new Error("Produto sem SKU válido.")).message).toBe(
        "Produto sem SKU válido.",
      );
    });

    it("oculta Error com detalhes internos", () => {
      expect(
        sanitizeApiError(new TypeError("Cannot read properties of undefined (reading 'id')"))
          .message,
      ).toBe("Ocorreu um erro inesperado. Tente novamente.");
    });

    it.each([null, undefined])("valor ausente (%s) vira mensagem genérica", (value) => {
      expect(sanitizeApiError(value).message).toBe("Ocorreu um erro inesperado. Tente novamente.");
    });

    it.each(["texto", 42, {}])(
      "valor sem `message` (%s) lança TypeError (comportamento atual — achado A8)",
      (value) => {
        // isLikelyCorsError chama error.message.toLowerCase() sem checar o tipo.
        expect(() => sanitizeApiError(value)).toThrow(TypeError);
      },
    );
  });
});
