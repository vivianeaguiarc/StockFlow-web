import { renderHook, waitFor } from "@testing-library/react";
import type { PropsWithChildren } from "react";
import { describe, expect, it, vi } from "vitest";

import { showApiError, showSuccess, TOAST_MESSAGES } from "@/components/feedback/toast";
import { useCreateProduct } from "@/features/products/hooks/use-create-product";
import { useDeleteProduct } from "@/features/products/hooks/use-delete-product";
import { useUpdateProduct } from "@/features/products/hooks/use-update-product";
import { productService } from "@/features/products/services/product-service";
import type { Product } from "@/features/products/types/product";
import { AllProviders, createTestQueryClient } from "@/test/test-utils";

vi.mock("@/features/products/services/product-service", () => ({
  productService: {
    create: vi.fn(),
    update: vi.fn(),
    delete: vi.fn(),
  },
}));

vi.mock("@/components/feedback/toast", () => ({
  showSuccess: vi.fn(),
  showApiError: vi.fn(),
  TOAST_MESSAGES: {
    product: {
      created: "Produto criado com sucesso.",
      updated: "Produto atualizado com sucesso.",
      deleted: "Produto removido com sucesso.",
    },
    generic: {
      actionFailed: "Não foi possível concluir a ação.",
    },
  },
}));

const mockProduct: Product = {
  id: "prod-1",
  name: "Notebook Pro",
  sku: "NB-001",
  category: "Eletrônicos",
  quantity: 5,
  status: "active",
};

function createWrapper() {
  const queryClient = createTestQueryClient();

  return function Wrapper({ children }: PropsWithChildren) {
    return <AllProviders queryClient={queryClient}>{children}</AllProviders>;
  };
}

describe("product mutation hooks", () => {
  it("useCreateProduct cria produto e exibe toast de sucesso", async () => {
    vi.mocked(productService.create).mockResolvedValue(mockProduct);

    const { result } = renderHook(() => useCreateProduct(), { wrapper: createWrapper() });

    await result.current.mutateAsync({
      name: "Notebook Pro",
      sku: "NB-001",
      categoryId: "cat-1",
      quantity: 5,
      minQuantity: 1,
      price: 100,
      status: "active",
    });

    expect(productService.create).toHaveBeenCalled();
    expect(showSuccess).toHaveBeenCalledWith(TOAST_MESSAGES.product.created);
  });

  it("useUpdateProduct atualiza produto e exibe toast de sucesso", async () => {
    vi.mocked(productService.update).mockResolvedValue(mockProduct);

    const { result } = renderHook(() => useUpdateProduct(), { wrapper: createWrapper() });

    await result.current.mutateAsync({
      id: "prod-1",
      payload: { name: "Notebook Atualizado" },
    });

    expect(productService.update).toHaveBeenCalledWith("prod-1", { name: "Notebook Atualizado" });
    expect(showSuccess).toHaveBeenCalledWith(TOAST_MESSAGES.product.updated);
  });

  it("useDeleteProduct remove produto e exibe toast de sucesso", async () => {
    vi.mocked(productService.delete).mockResolvedValue(undefined);

    const { result } = renderHook(() => useDeleteProduct(), { wrapper: createWrapper() });

    await result.current.mutateAsync("prod-1");

    expect(productService.delete).toHaveBeenCalledWith("prod-1");
    expect(showSuccess).toHaveBeenCalledWith(TOAST_MESSAGES.product.deleted);
  });

  it("useCreateProduct exibe toast de erro quando a API falha", async () => {
    vi.mocked(productService.create).mockRejectedValue({
      message: "Erro de conflito",
      statusCode: 409,
    });

    const { result } = renderHook(() => useCreateProduct(), { wrapper: createWrapper() });

    await expect(
      result.current.mutateAsync({
        name: "Notebook Pro",
        sku: "NB-001",
        categoryId: "cat-1",
        quantity: 5,
        minQuantity: 1,
        price: 100,
        status: "active",
      }),
    ).rejects.toBeTruthy();

    await waitFor(() => {
      expect(showApiError).toHaveBeenCalled();
    });
  });
});
