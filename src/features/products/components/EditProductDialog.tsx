"use client";

import { useMemo } from "react";

import { SafeErrorMessage } from "@/components/feedback/SafeErrorMessage";
import {
  Button,
  Modal,
  ModalContent,
  ModalDescription,
  ModalFooter,
  ModalHeader,
  ModalOverlay,
  ModalTitle,
} from "@/components/ui";
import { ProductForm } from "@/features/products/components/ProductForm";
import { useUpdateProduct } from "@/features/products/hooks/use-update-product";
import {
  formValuesToCreatePayload,
  type ProductFormValues,
  productToFormValues,
} from "@/features/products/schemas/product-schema";
import type { Product } from "@/features/products/types/product";
import { getProductErrorMessage } from "@/features/products/utils/product-error";

const FORM_ID = "edit-product-form";

export type EditProductDialogProps = {
  product: Product | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function EditProductDialog({ product, open, onOpenChange }: EditProductDialogProps) {
  const { mutate, isPending, error, reset: resetMutation } = useUpdateProduct();

  const initialData = useMemo(
    () => (product ? productToFormValues(product) : undefined),
    [product],
  );

  const handleClose = () => {
    if (isPending) return;
    resetMutation();
    onOpenChange(false);
  };

  const handleSubmit = (values: ProductFormValues) => {
    if (!product) return;

    resetMutation();

    mutate(
      {
        id: product.id,
        payload: formValuesToCreatePayload(values),
      },
      {
        onSuccess: () => {
          onOpenChange(false);
        },
      },
    );
  };

  return (
    <Modal open={open} onOpenChange={onOpenChange}>
      <ModalOverlay onClose={handleClose} />
      <ModalContent className="max-w-2xl" onClose={handleClose}>
        <ModalHeader>
          <ModalTitle>Editar produto</ModalTitle>
          <ModalDescription>
            {product
              ? `Atualize as informações de "${product.name}".`
              : "Selecione um produto para editar."}
          </ModalDescription>
        </ModalHeader>

        <SafeErrorMessage
          error={error}
          title="Não foi possível salvar o produto"
          className="mb-4"
          resolveMessage={getProductErrorMessage}
        />

        {product ? (
          <ProductForm
            key={product.id}
            formId={FORM_ID}
            initialData={initialData}
            selectedCategoryLabel={product.category !== "—" ? product.category : undefined}
            isSubmitting={isPending}
            onSubmit={handleSubmit}
          />
        ) : null}

        <ModalFooter>
          <Button type="button" variant="outline" onClick={handleClose} disabled={isPending}>
            Cancelar
          </Button>
          <Button
            type="submit"
            form={FORM_ID}
            isLoading={isPending}
            disabled={isPending || !product}
          >
            {isPending ? "Salvando..." : "Salvar alterações"}
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
}
