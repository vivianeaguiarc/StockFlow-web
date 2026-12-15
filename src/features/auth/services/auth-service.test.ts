import { beforeEach, describe, expect, it, vi } from "vitest";

import { API_PATHS } from "@/constants/api-paths";
import { authService } from "@/features/auth/services/auth-service";
import { apiClient } from "@/services/api/api-client";
import { setTokens } from "@/services/auth/token-storage";

vi.mock("@/services/api/api-client", () => ({
  apiClient: { get: vi.fn(), post: vi.fn(), patch: vi.fn(), delete: vi.fn() },
}));

describe("authService.logout", () => {
  beforeEach(() => {
    vi.mocked(apiClient.post).mockReset();
  });

  it("envia o refresh token no corpo para o backend revogá-lo", async () => {
    setTokens({ accessToken: "a", refreshToken: "refresh-1" });
    vi.mocked(apiClient.post).mockResolvedValue({ status: 204 });

    await authService.logout();

    expect(apiClient.post).toHaveBeenCalledWith(API_PATHS.auth.logout, {
      refreshToken: "refresh-1",
    });
  });

  it("não chama a API sem refresh token guardado", async () => {
    await authService.logout();

    expect(apiClient.post).not.toHaveBeenCalled();
  });

  it("não propaga falha do backend: o logout local segue", async () => {
    setTokens({ accessToken: "a", refreshToken: "refresh-1" });
    vi.mocked(apiClient.post).mockRejectedValue(new Error("offline"));

    await expect(authService.logout()).resolves.toBeUndefined();
  });
});
