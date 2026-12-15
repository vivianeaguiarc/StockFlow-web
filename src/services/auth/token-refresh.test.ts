import axios from "axios";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { refreshAccessToken } from "@/services/auth/token-refresh";
import { getAccessToken, getRefreshToken, setTokens } from "@/services/auth/token-storage";
import type { components } from "@/types/api/stockflow-api";

vi.mock("axios", async (importOriginal) => {
  const actual = await importOriginal<typeof import("axios")>();
  return { ...actual, default: { ...actual.default, post: vi.fn() } };
});

const ROTATED: components["schemas"]["RefreshTokenResponse"] = {
  success: true,
  message: "Token refreshed successfully",
  data: { accessToken: "access-2", refreshToken: "refresh-2" },
};

describe("refreshAccessToken", () => {
  beforeEach(() => {
    vi.mocked(axios.post).mockReset();
    window.localStorage.clear();
    setTokens({ accessToken: "access-1", refreshToken: "refresh-1" });
  });

  it("envia o refresh token, grava o par rotacionado e devolve o access token", async () => {
    vi.mocked(axios.post).mockResolvedValue({ data: ROTATED });

    await expect(refreshAccessToken()).resolves.toBe("access-2");

    expect(axios.post).toHaveBeenCalledWith(
      expect.stringMatching(/\/v1\/auth\/refresh$/),
      { refreshToken: "refresh-1" },
      expect.any(Object),
    );
    expect(getAccessToken()).toBe("access-2");
    expect(getRefreshToken()).toBe("refresh-2");
  });

  it("chamadas simultâneas compartilham uma única requisição", async () => {
    vi.mocked(axios.post).mockResolvedValue({ data: ROTATED });

    const results = await Promise.all([
      refreshAccessToken(),
      refreshAccessToken(),
      refreshAccessToken(),
    ]);

    expect(results).toEqual(["access-2", "access-2", "access-2"]);
    expect(axios.post).toHaveBeenCalledTimes(1);
  });

  it("depois de terminar, a próxima renovação faz uma requisição nova", async () => {
    vi.mocked(axios.post).mockResolvedValue({ data: ROTATED });

    await refreshAccessToken();
    await refreshAccessToken();

    expect(axios.post).toHaveBeenCalledTimes(2);
    expect(vi.mocked(axios.post).mock.calls[1]?.[1]).toEqual({ refreshToken: "refresh-2" });
  });

  it("usa o par gravado por outra aba quando o refresh dela venceu a corrida", async () => {
    vi.mocked(axios.post).mockImplementation(async () => {
      // Enquanto esta aba esperava, a outra rotacionou e gravou o par novo.
      setTokens({ accessToken: "access-outra-aba", refreshToken: "refresh-outra-aba" });
      throw new Error("Request failed with status code 401");
    });

    await expect(refreshAccessToken()).resolves.toBe("access-outra-aba");
  });

  it("falha quando o refresh é recusado e ninguém renovou a sessão", async () => {
    vi.mocked(axios.post).mockRejectedValue(new Error("Request failed with status code 401"));

    await expect(refreshAccessToken()).rejects.toThrow("401");
    expect(getRefreshToken()).toBe("refresh-1");
  });

  it("falha sem chamar a API quando não há refresh token", async () => {
    window.localStorage.clear();

    await expect(refreshAccessToken()).rejects.toThrow(/Sem refresh token/);
    expect(axios.post).not.toHaveBeenCalled();
  });

  it("recusa resposta fora do contrato sem gravar nada", async () => {
    vi.mocked(axios.post).mockResolvedValue({ data: { data: { accessToken: "x" } } });

    await expect(refreshAccessToken()).rejects.toThrow(/fora do contrato/);
    expect(getAccessToken()).toBe("access-1");
  });
});
