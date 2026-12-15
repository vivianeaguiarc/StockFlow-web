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
import { setTokens } from "@/services/auth/token-storage";

vi.mock("@/services/auth/session-cleanup", () => ({
  handleUnauthorizedSession: vi.fn(),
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

describe("apiClient", () => {
  beforeEach(() => {
    lastConfig = null;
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
});
