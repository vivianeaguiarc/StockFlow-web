import {
  type AxiosAdapter,
  AxiosError,
  type AxiosResponse,
  type InternalAxiosRequestConfig,
} from "axios";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { ACTIVE_TENANT_STORAGE_KEY } from "@/features/tenant/services/tenant-storage";
import { apiClient } from "@/services/api/api-client";
import type { NormalizedApiError } from "@/services/api/api-error";
import { handleUnauthorizedSession } from "@/services/auth/session-cleanup";
import { refreshAccessToken } from "@/services/auth/token-refresh";
import { setTokens } from "@/services/auth/token-storage";

vi.mock("@/services/auth/session-cleanup", () => ({
  handleUnauthorizedSession: vi.fn(),
}));

vi.mock("@/services/auth/token-refresh", () => ({
  refreshAccessToken: vi.fn(),
}));

let lastConfig: InternalAxiosRequestConfig | null = null;

function okAdapter(data: unknown = { ok: true }): AxiosAdapter {
  return async (config) => {
    lastConfig = config;
    return { data, status: 200, statusText: "OK", headers: {}, config } as AxiosResponse;
  };
}

function failingAdapter(status: number, data: unknown = {}): AxiosAdapter {
  return async (config) => {
    lastConfig = config;
    throw new AxiosError("Request failed", "ERR_BAD_REQUEST", config, null, {
      status,
      statusText: "",
      data,
      headers: {},
      config,
    });
  };
}

async function captureRejection(promise: Promise<unknown>): Promise<NormalizedApiError> {
  try {
    await promise;
  } catch (error) {
    return error as NormalizedApiError;
  }

  throw new Error("A requisição deveria ter falhado.");
}

/** Falha com 401 nas primeiras `failures` chamadas e responde 200 depois. */
function expiringAdapter(failures = 1) {
  const authorizations: (string | undefined)[] = [];
  let calls = 0;

  const adapter: AxiosAdapter = async (config) => {
    authorizations.push(config.headers.get("Authorization") as string | undefined);
    calls += 1;
    if (calls <= failures) return failingAdapter(401)(config);
    return okAdapter({ data: "fresh" })(config);
  };

  return { adapter, authorizations };
}

describe("apiClient", () => {
  beforeEach(() => {
    lastConfig = null;
    vi.mocked(handleUnauthorizedSession).mockClear();
    vi.mocked(refreshAccessToken).mockReset();
  });

  it("define timeout de 15s e headers JSON padrão", () => {
    expect(apiClient.defaults.timeout).toBe(15_000);
    expect(apiClient.defaults.headers.Accept).toBe("application/json");
    expect(apiClient.defaults.headers["Content-Type"]).toBe("application/json");
  });

  describe("interceptor de requisição", () => {
    it("não envia Authorization sem sessão", async () => {
      await apiClient.get("/v1/products", { adapter: okAdapter() });

      expect(lastConfig?.headers.get("Authorization")).toBeUndefined();
    });

    it("envia o access token como Bearer", async () => {
      setTokens({ accessToken: "abc.def.ghi", refreshToken: "r" });

      await apiClient.get("/v1/products", { adapter: okAdapter() });

      expect(lastConfig?.headers.get("Authorization")).toBe("Bearer abc.def.ghi");
    });

    it("não envia X-Tenant-Id: o backend resolve a empresa pelo JWT (T-05)", async () => {
      setTokens({ accessToken: "abc.def.ghi", refreshToken: "r" });
      window.localStorage.setItem(ACTIVE_TENANT_STORAGE_KEY, "tenant-a");

      await apiClient.get("/v1/products", { adapter: okAdapter() });

      expect(lastConfig?.headers.get("X-Tenant-Id")).toBeUndefined();
    });
  });

  describe("interceptor de resposta", () => {
    it("repassa respostas de sucesso sem alteração", async () => {
      const response = await apiClient.get("/v1/products", { adapter: okAdapter({ data: [] }) });

      expect(response.data).toEqual({ data: [] });
      expect(handleUnauthorizedSession).not.toHaveBeenCalled();
    });

    it("em 401 encerra a sessão informando a URL e rejeita com erro normalizado", async () => {
      const error = await captureRejection(
        apiClient.get("/v1/products", { adapter: failingAdapter(401) }),
      );

      expect(handleUnauthorizedSession).toHaveBeenCalledWith("/v1/products");
      expect(error).toMatchObject({ statusCode: 401, isSessionExpired: true });
    });

    it.each([400, 403, 404, 409, 422, 500])(
      "em %i não encerra a sessão e rejeita com erro normalizado",
      async (status) => {
        const error = await captureRejection(
          apiClient.post("/v1/products", {}, { adapter: failingAdapter(status) }),
        );

        expect(handleUnauthorizedSession).not.toHaveBeenCalled();
        expect(error.statusCode).toBe(status);
        expect(typeof error.message).toBe("string");
        expect(error).not.toBeInstanceOf(AxiosError);
      },
    );

    it("rejeita erro de transporte (sem resposta) como erro de rede", async () => {
      const adapter: AxiosAdapter = async (config) => {
        throw new AxiosError("timeout of 15000ms exceeded", "ECONNABORTED", config);
      };

      const error = await captureRejection(apiClient.get("/v1/products", { adapter }));

      expect(handleUnauthorizedSession).not.toHaveBeenCalled();
      expect(error).toMatchObject({ isNetworkError: true, isCorsError: false });
    });
  });

  describe("renovação de sessão em 401", () => {
    beforeEach(() => {
      setTokens({ accessToken: "velho", refreshToken: "refresh-1" });
    });

    /** Como o refresh real: grava o par novo antes de devolver o access token. */
    function refreshSucceeds() {
      vi.mocked(refreshAccessToken).mockImplementation(async () => {
        setTokens({ accessToken: "novo", refreshToken: "refresh-2" });
        return "novo";
      });
    }

    it("renova o token e repete a requisição com o access token novo", async () => {
      refreshSucceeds();
      const { adapter, authorizations } = expiringAdapter();

      const response = await apiClient.get("/v1/products", { adapter });

      expect(response.data).toEqual({ data: "fresh" });
      expect(authorizations).toEqual(["Bearer velho", "Bearer novo"]);
      expect(handleUnauthorizedSession).not.toHaveBeenCalled();
    });

    it("tenta só uma vez: 401 depois do refresh encerra a sessão", async () => {
      refreshSucceeds();
      const { adapter, authorizations } = expiringAdapter(2);

      const error = await captureRejection(apiClient.get("/v1/products", { adapter }));

      expect(refreshAccessToken).toHaveBeenCalledTimes(1);
      expect(authorizations).toHaveLength(2);
      expect(handleUnauthorizedSession).toHaveBeenCalledWith("/v1/products");
      expect(error.statusCode).toBe(401);
    });

    it("encerra a sessão quando o refresh falha", async () => {
      vi.mocked(refreshAccessToken).mockRejectedValue(new Error("refresh revogado"));

      const error = await captureRejection(
        apiClient.get("/v1/products", { adapter: failingAdapter(401) }),
      );

      expect(handleUnauthorizedSession).toHaveBeenCalledWith("/v1/products");
      expect(error.statusCode).toBe(401);
    });

    it.each(["/v1/auth/login", "/v1/auth/logout", "/v1/auth/refresh", "/v1/auth/register"])(
      "não tenta renovar em 401 de %s",
      async (url) => {
        await captureRejection(apiClient.post(url, {}, { adapter: failingAdapter(401) }));

        expect(refreshAccessToken).not.toHaveBeenCalled();
      },
    );

    it("não tenta renovar sem refresh token guardado", async () => {
      window.localStorage.clear();

      await captureRejection(apiClient.get("/v1/products", { adapter: failingAdapter(401) }));

      expect(refreshAccessToken).not.toHaveBeenCalled();
      expect(handleUnauthorizedSession).toHaveBeenCalledWith("/v1/products");
    });
  });
});
