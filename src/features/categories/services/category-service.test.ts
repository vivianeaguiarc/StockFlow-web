import { beforeEach, describe, expect, it, vi } from "vitest";

import { API_PATHS } from "@/constants/api-paths";
import {
  formValuesToCreatePayload,
  formValuesToUpdatePayload,
} from "@/features/categories/schemas/category-schema";
import { categoryService } from "@/features/categories/services/category-service";
import { apiClient } from "@/services/api/api-client";
import type { components } from "@/types/api/stockflow-api";

vi.mock("@/services/api/api-client", () => ({
  apiClient: { get: vi.fn(), post: vi.fn(), patch: vi.fn(), delete: vi.fn() },
}));

type Schemas = components["schemas"];

const ACTIVE: Schemas["Category"] = {
  id: "cat-1",
  companyId: "company-1",
  name: "Eletrônicos",
  description: null,
  status: "ACTIVE",
  createdAt: "2026-12-01T10:00:00.000Z",
  updatedAt: "2026-12-01T10:00:00.000Z",
};

const INACTIVE: Schemas["Category"] = {
  ...ACTIVE,
  id: "cat-2",
  name: "Antigos",
  status: "INACTIVE",
};

function envelope<T>(data: T) {
  return { data: { success: true, message: "ok", data } };
}

describe("categoryService (contrato)", () => {
  beforeEach(() => {
    vi.mocked(apiClient.get).mockReset();
    vi.mocked(apiClient.post).mockReset();
    vi.mocked(apiClient.patch).mockReset();
  });

  describe("findAll", () => {
    it("envia pageSize e status no formato do contrato", async () => {
      vi.mocked(apiClient.get).mockResolvedValue({ data: { data: [], pagination: undefined } });

      await categoryService.findAll({ page: 2, limit: 100, search: " ele ", status: "active" });

      expect(apiClient.get).toHaveBeenCalledWith(API_PATHS.categories, {
        params: {
          page: 2,
          pageSize: 100,
          search: "ele",
          status: "ACTIVE",
          sortBy: "name",
          sortOrder: "asc",
        },
      });
    });

    it("traduz o status e lê a paginação do contrato", async () => {
      const response: Schemas["PaginatedCategoriesResponse"] = {
        data: [ACTIVE, INACTIVE],
        pagination: {
          page: 1,
          limit: 10,
          totalItems: 42,
          totalPages: 5,
          hasNextPage: true,
          hasPreviousPage: false,
        },
      };
      vi.mocked(apiClient.get).mockResolvedValue({ data: response });

      const result = await categoryService.findAll({ page: 1, limit: 10 });

      expect(result.total).toBe(42);
      expect(result.data.map((item) => item.status)).toEqual(["active", "inactive"]);
      expect(result.data[0]).toEqual({
        id: "cat-1",
        name: "Eletrônicos",
        description: undefined,
        status: "active",
        createdAt: "2026-12-01T10:00:00.000Z",
        updatedAt: "2026-12-01T10:00:00.000Z",
      });
    });

    it("falha de forma explícita com status fora do contrato, sem assumir 'ativa'", async () => {
      vi.mocked(apiClient.get).mockResolvedValue({
        data: { data: [{ ...ACTIVE, status: "ARCHIVED" }] },
      });

      await expect(categoryService.findAll({ page: 1, limit: 10 })).rejects.toThrow(
        /Categoria fora do contrato da API/,
      );
    });
  });

  describe("create", () => {
    it("não envia status (o contrato não aceita) e omite descrição vazia", async () => {
      vi.mocked(apiClient.post).mockResolvedValue(envelope(ACTIVE));

      const payload = formValuesToCreatePayload({
        name: "Eletrônicos",
        description: "  ",
        status: "inactive",
      });
      const created = await categoryService.create(payload);

      expect(apiClient.post).toHaveBeenCalledWith(API_PATHS.categories, { name: "Eletrônicos" });
      expect(created.id).toBe("cat-1");
    });
  });

  describe("update", () => {
    it("envia status em maiúsculas e descrição vazia para limpá-la", async () => {
      vi.mocked(apiClient.patch).mockResolvedValue(envelope(INACTIVE));

      const payload = formValuesToUpdatePayload({
        name: "Antigos",
        description: "",
        status: "inactive",
      });
      const updated = await categoryService.update("cat-2", payload);

      expect(apiClient.patch).toHaveBeenCalledWith(`${API_PATHS.categories}/cat-2`, {
        name: "Antigos",
        description: "",
        status: "INACTIVE",
      });
      expect(updated.status).toBe("inactive");
    });
  });
});
